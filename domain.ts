const customerPointsDB = new Map<string, number>()

export interface Result {
    type: 'error' | 'log' | 'warn'
    message: string
} 


export function earnPoints(customerId: string, points:number): Result[] {
    if(points < 0){
        return [{
            type: 'error',
            message: 'points cannot be negative'
        }]
    }
    customerPointsDB.set(customerId, customerPointsDB.get(customerId) || 0 + points)
    return [{
        type: 'log',
        message: `added ${points} to user ${customerId}`
    }]
}

export function redeemPoints(customerId: string, points:number): Result[] 
{
    if(points < 0){
        return [{
            type: 'error',
            message: 'points cannot be negative'
        }]
    }

    const currentBalance = customerPointsDB.get(customerId) || 0
    const valueAfterRedeem = currentBalance - points;

    if(currentBalance - points < 0){
        return [{
            type: 'error',
            message: `cannot redeem ${points} points for user ${customerId} as it has only ${currentBalance}`
        }]
    }

    customerPointsDB.set(customerId, valueAfterRedeem);

    const result: Result[] = [{
        type: 'log',
        message: `reedemed ${points} from user ${customerId}`
    }]

    if(valueAfterRedeem < 10){
        result.push({
            type: 'warn',
            message: `user ${customerId} has only ${valueAfterRedeem} points left`
        })
    }

    return result;
}