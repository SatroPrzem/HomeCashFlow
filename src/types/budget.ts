export type TransactionType = 'income' | 'expenditure '

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  title: string
  date: string // ISO (YYYY-MM-DD)
  categoryId?: string
}
