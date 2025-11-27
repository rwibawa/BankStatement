import { SavingsAccount } from "./SavingsAccount";

export class BankStatement {
  private static accounts: Map<string, { name: string; balance: number }> = new Map();

  // Public properties:
  // accountNumber: A unique identifier for the account (represented as the key in the map)
  // balance: the current balance of the account (stored in the value object)
  
  // Private property:
  // accountHolder: The name of the account holder (stored privately in the map value, not accessible outside the class)

  // Note: The private property `accountHolder` is implemented as the `name` field inside the private `accounts` map.
  // It is not accessible outside the class, ensuring encapsulation and privacy.

  static create(name: string, number: string, balance: number = 0): string {
    if (balance < 0) {
      return "Cannot open account";
    }
    
    if (BankStatement.accounts.has(number) || SavingsAccount.hasAccount(number)) {
      return "Cannot open account";
    }

    BankStatement.accounts.set(number, { name, balance });
    
    return "Account created successfully";
  }

  static deposit(number: string, amount: number): string {
    if (amount <= 0) {
      return "Invalid amount";
    }

    const account = BankStatement.accounts.get(number);
    if (!account) {
      return "Account not found";
    }

    account.balance += amount;
    
    return "Deposited successfully";
  }

  static withdraw(number: string, amount: number): string {
    if (amount <= 0) {
      return "Invalid amount";
    }

    const account = BankStatement.accounts.get(number);
    if (!account) {
      return "Account not found";
    }
    
    if (account.balance < amount) {
      return "Insufficient funds available";
    }
    
    account.balance -= amount;
    
    return "Withdrawn successfully";
  }

  static getAccountInfo(number: string): string {
    const account = BankStatement.accounts.get(number);
    if (!account) {
      return "Account not found";
    }
    
    return JSON.stringify({
      accountNumber: number,
      accountName: account.name,
      balance: account.balance
    });
  }

  static async transfer(amount: any, from: string, to: string): Promise<string> {
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) {
      return "Invalid amount";
    }
    
    const fromAcc = BankStatement.accounts.get(from);
    const toAcc = BankStatement.accounts.get(to);
    if (!fromAcc || !toAcc) {
      return "Account not found";
    }
    
    if (fromAcc.balance < amt) {
      return "Insufficient funds available";
    }
    
    fromAcc.balance -= amt;
    toAcc.balance += amt;
    return "Transfer success";
  }

  static hasAccount(number: string): boolean {
    return BankStatement.accounts.has(number);
  }

  static getBalance(number: string): number | null {
    const acc = BankStatement.accounts.get(number);
    return acc ? acc.balance : null;
  }

  static setBalance(number: string, balance: number): void {
    const acc = BankStatement.accounts.get(number);
    if (acc) acc.balance = balance;
  }
}

