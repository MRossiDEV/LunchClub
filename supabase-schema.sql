-- Supabase Database Schema for Lunch Club PWA
-- Run this SQL in your Supabase SQL Editor to set up the database

-- Users table
CREATE TABLE IF NOT EXISTS "User" (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  phone TEXT UNIQUE NOT NULL,
  credits INTEGER DEFAULT 0,
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders table
CREATE TABLE IF NOT EXISTS "Order" (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID REFERENCES "User"(id) ON DELETE CASCADE,
  meal TEXT NOT NULL,
  "pickupTime" TEXT NOT NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Transactions table
CREATE TABLE IF NOT EXISTS "Transaction" (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "userId" UUID REFERENCES "User"(id) ON DELETE CASCADE,
  provider TEXT CHECK (provider IN ('MERCADOPAGO', 'PAYPAL')) NOT NULL,
  "providerTransactionId" TEXT,
  pack INTEGER NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  currency TEXT NOT NULL,
  credits INTEGER NOT NULL,
  status TEXT CHECK (status IN ('PENDING', 'COMPLETED', 'FAILED')) DEFAULT 'PENDING',
  "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_user_phone ON "User"(phone);
CREATE INDEX IF NOT EXISTS idx_order_user_id ON "Order"("userId");
CREATE INDEX IF NOT EXISTS idx_order_created_at ON "Order"("createdAt");
CREATE INDEX IF NOT EXISTS idx_transaction_user_id ON "Transaction"("userId");
CREATE INDEX IF NOT EXISTS idx_transaction_status ON "Transaction"(status);
CREATE INDEX IF NOT EXISTS idx_transaction_created_at ON "Transaction"("createdAt");

-- Enable Row Level Security (RLS) for better security
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Order" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Transaction" ENABLE ROW LEVEL SECURITY;

-- Create policies (adjust these based on your authentication setup)
-- For now, allowing all operations (you should restrict these in production)
CREATE POLICY "Allow all operations on User" ON "User" FOR ALL USING (true);
CREATE POLICY "Allow all operations on Order" ON "Order" FOR ALL USING (true);
CREATE POLICY "Allow all operations on Transaction" ON "Transaction" FOR ALL USING (true);