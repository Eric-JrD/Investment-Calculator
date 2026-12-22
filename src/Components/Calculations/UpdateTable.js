import { useState } from 'react';
import calculate from './Calculations.js'

export default function updateTable(){
    const [intialInvestment, setInitialInvestment] = useState(10000);
    const [annualInvestment, setAnnualInvestment] = useState(300);
    const [expectedReturn, setExpectedReturn] = useState(5.5);
    const [duration, setDuration] = useState(12);

    function handleInitialInvestment(event){
        setInitialInvestment(Number(event.target.value));
        console.log("Initial Investment", Number(event.target.value));
    }
    function handleAnnualInvestment(event){
        setAnnualInvestment(Number(event.target.value));
    }
        function handleExpectedReturn(event){
        setExpectedReturn(Number(event.target.value));
    }
    function handleDuration(event){
        setDuration(Number(event.target.value));
    }

    const results = calculate(intialInvestment, annualInvestment, expectedReturn, duration);
    console.table(results);

    return{
        intialInvestment, annualInvestment,
        expectedReturn, duration,
        handleInitialInvestment, handleAnnualInvestment,
        handleExpectedReturn, handleDuration,
        results
    };
}
