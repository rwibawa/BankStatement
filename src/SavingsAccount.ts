import { BankStatement } from './BankStatement';

export class SavingsAccount extends BankStatement {
  private static savings: Map<string, { name: string; balance: number; interestRate?: number }> = new Map();

  // Public property:
  // interestRate: the interest rate for the savings account (optional, stored in the value object)

  static create(name: string, number: string, balance: number = 0, interestRate?: number): string {
    if (balance < 0) {
      return "Cannot open account";
    }
    
    if (BankStatement.hasAccount(number) || SavingsAccount.savings.has(number)) {
      return "Cannot open account";
    }

    SavingsAccount.savings.set(number, { name, balance, interestRate });
    return "Account created successfully";
  }

  static applyInterest(number: string, rate: any): string {
    const r = parseFloat(rate);
    if (isNaN(r) || r < 0) {
      return "Invalid rate given";
    }

    const account = SavingsAccount.savings.get(number);
    if (!account) {
      return "Account not found";
    }
    
    const futureBalance = account.balance * Math.pow(1 + 0.01 * r, 10);
    
    return Math.floor(futureBalance).toString();
  }

  static hasAccount(number: string): boolean {
    return SavingsAccount.savings.has(number);
  }
}