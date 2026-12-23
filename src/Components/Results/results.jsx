import './Results.css';

export default function Results({results}){
    let rows = [];

    for(let i = 0; i < results.length; i++){
        let result = results[i];

        rows = [...rows, (
            <tr key={result.i}>
                <td> {result.i} </td>
                <td> ${result.investmentValue.toFixed(0)} </td>
                <td> ${result.yearlyInterest.toFixed(0)} </td>
                <td> ${result.totalInterest.toFixed(0)} </td>
                <td> ${result.investedCapital.toFixed(0)} </td>
            </tr>
        )];
    }
    
    return(
        <table>
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Investment Value</th>
                    <th>Interest (Year)</th>
                    <th>Total Interest</th>
                    <th>Invested Capital</th>
                </tr>
            </thead>
            <tbody>
                {rows}
            </tbody>
        </table>
    );
}