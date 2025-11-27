import { BankStatement } from "./BankStatement";
import { SavingsAccount } from "./SavingsAccount";
import { createWriteStream, WriteStream } from "fs";

async function main() { 
  const ws: WriteStream = createWriteStream(process.env['OUTPUT_PATH']); 
  const jsonString = inputString( 0 ); 
  const jsonObj = JSON.parse(jsonString); 
  const { numberOfOperations, operations} = jsonObj;
  
  let content = ''; 
  for (let i = 0; i < numberOfOperations; i++) { 
    const op = operations[i]; 
    switch (op.type) { 
      case "createAccount": 
        content += BankStatement.create(op.accountHolder, op.accountNumber, op.balance); 
        break; 
      case "createSavingsAccount": 
        content += SavingAccount.create(op.accountHolder, op.accountNumber, op.balance); 
        break; 
      case "deposit": 
        content += BankStatement.deposit(op.accountNumber, op.amount); 
        break; 
      case "withdraw": 
        content += BankStatement.withdraw(op.accountNumber, op.amount); 
        break; 
      case "getAccountInfo": 
        content += BankStatement.getAccountInfo(op.accountNumber); 
        break; 
      case "transfer": 
        content += await BankStatement.transfer(op.amount, op.from, op.to); 
        break; 
      case "applyInterest": 
        content += SavingsAccount.applyInterest(op.accountNumber, op.rate); 
        break; 
    }

    if (i !== numberOfOperations - 1) content += '\n';
    ws.write(content); ws.end(); 
}