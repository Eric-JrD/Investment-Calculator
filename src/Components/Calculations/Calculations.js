export default function calculate( intialInvestment, annualInvestment, expectedReturn, duration ){
    let investmentValue = intialInvestment;
    let yearlyInterest = 0;
    let totalInterest = 0;
    let investedCapital = intialInvestment;
    let results = [];

    for(let i = 1; i <= duration; i++){
        yearlyInterest = investmentValue * (expectedReturn/100);
        investmentValue += yearlyInterest + annualInvestment;
        totalInterest += yearlyInterest;
        investedCapital += annualInvestment;

        results = [...results, {i, investmentValue, yearlyInterest, totalInterest, investedCapital}];
    }

    return results;

}