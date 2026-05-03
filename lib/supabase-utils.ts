// Supabase database utilities
// This file contains helper functions for database operations using Supabase

import { supabase } from '@/lib/supabase';

// Types based on your database schema
export interface User {
  id: string;
  phone: string;
  credits: number;
  createdAt: string;
}

export interface Order {
  id: string;
  userId: string;
  meal: string;
  pickupTime: string;
  createdAt: string;
  user?: User;
}

export interface Transaction {
  id: string;
  userId: string;
  provider: 'MERCADOPAGO' | 'PAYPAL';
  providerTransactionId?: string;
  pack: number;
  amount: number;
  currency: string;
  credits: number;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  createdAt: string;
}

// User operations
export async function createUser(phone: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('User')
    .insert([{ phone, credits: 0 }])
    .select()
    .single();

  if (error) {
    console.error('Error creating user:', error);
    return null;
  }

  return data;
}

export async function getUserById(userId: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('User')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user:', error);
    return null;
  }

  return data;
}

export async function getUserByPhone(phone: string): Promise<User | null> {
  const { data, error } = await supabase
    .from('User')
    .select('*')
    .eq('phone', phone)
    .single();

  if (error) {
    console.error('Error fetching user by phone:', error);
    return null;
  }

  return data;
}

export async function updateUserCredits(userId: string, creditsToAdd: number): Promise<User | null> {
  // First get current credits
  const currentUser = await getUserById(userId);
  if (!currentUser) {
    console.error('User not found for credit update');
    return null;
  }

  const newCredits = currentUser.credits + creditsToAdd;

  const { data, error } = await supabase
    .from('User')
    .update({ credits: newCredits })
    .eq('id', userId)
    .select()
    .single();

  if (error) {
    console.error('Error updating user credits:', error);
    return null;
  }

  return data;
}

// Order operations
export async function createOrder(userId: string, meal: string, pickupTime: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from('Order')
    .insert([{ userId, meal, pickupTime }])
    .select('*, user:User(*)')
    .single();

  if (error) {
    console.error('Error creating order:', error);
    return null;
  }

  return data;
}

export async function getUserOrders(userId: string): Promise<Order[]> {
  const { data, error } = await supabase
    .from('Order')
    .select('*, user:User(*)')
    .eq('userId', userId)
    .order('createdAt', { ascending: false });

  if (error) {
    console.error('Error fetching user orders:', error);
    return [];
  }

  return data || [];
}

// Transaction operations
export async function createTransaction(
  userId: string,
  provider: 'MERCADOPAGO' | 'PAYPAL',
  pack: number,
  amount: number,
  currency: string,
  credits: number
): Promise<Transaction | null> {
  const { data, error } = await supabase
    .from('Transaction')
    .insert([{
      userId,
      provider,
      pack,
      amount,
      currency,
      credits,
      status: 'PENDING'
    }])
    .select()
    .single();

  if (error) {
    console.error('Error creating transaction:', error);
    return null;
  }

  return data;
}

export async function updateTransactionStatus(
  transactionId: string,
  status: 'PENDING' | 'COMPLETED' | 'FAILED',
  providerTransactionId?: string
): Promise<Transaction | null> {
  const updateData: any = { status };
  if (providerTransactionId) {
    updateData.providerTransactionId = providerTransactionId;
  }

  const { data, error } = await supabase
    .from('Transaction')
    .update(updateData)
    .eq('id', transactionId)
    .select()
    .single();

  if (error) {
    console.error('Error updating transaction:', error);
    return null;
  }

  return data;
}

export async function getTransactionById(transactionId: string): Promise<Transaction | null> {
  const { data, error } = await supabase
    .from('Transaction')
    .select('*')
    .eq('id', transactionId)
    .single();

  if (error) {
    console.error('Error fetching transaction:', error);
    return null;
  }

  return data;
}

// Real-time subscriptions
export function subscribeToUserCredits(userId: string, callback: (payload: any) => void) {
  const subscription = supabase
    .channel('user-credits')
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'User',
        filter: `id=eq.${userId}`,
      },
      callback
    )
    .subscribe();

  return subscription;
}

export function subscribeToUserOrders(userId: string, callback: (payload: any) => void) {
  const subscription = supabase
    .channel('user-orders')
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'Order',
        filter: `userId=eq.${userId}`,
      },
      callback
    )
    .subscribe();

  return subscription;
}