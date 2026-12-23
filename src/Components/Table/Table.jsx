import updateTable from '../Calculations/UpdateTable';
import './Table.css';
import Results from '../Results/results.jsx';

export default function(){

  const{
    intialInvestment, annualInvestment,
    expectedReturn, duration,
    handleInitialInvestment, handleAnnualInvestment,
    handleExpectedReturn, handleDuration,
    results
  } = updateTable();

  let output;

  if(duration < 1){ output = <p>Invalid Duration!</p> }
  else{ output = <Results results = {results} /> }

    return(
      <>
    <div className="investTable">
        <div className='top'>
          <div>
            <label>INITIAL INVESTMENT</label>
            <br />
            <input type="number" value={intialInvestment} onChange={handleInitialInvestment}/>
          </div>
        
          <div>
            <label>ANNUAL INVESTMENT </label>
            <br />
            <input type="number" value={annualInvestment} onChange={handleAnnualInvestment}/>
          </div>
        </div>
        
        <div className='bottom'>
          <div>
            <label>EXPECTED RETURN</label>
            <br />
            <input type="number" value={expectedReturn} onChange={handleExpectedReturn}/>
          </div>

          <div>
            <label>DURATION</label>
            <br />
            <input type="number" value={duration} onChange={handleDuration}/>
          </div>
        </div>
    </div>

    {output}
    </>
    );

    
}

