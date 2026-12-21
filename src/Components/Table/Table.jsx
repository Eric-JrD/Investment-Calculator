import './Table.css';

export default function(){
    return(
    <div className="investTable">
        <div className='top'>
            <div>
              <label>INITIAL INVESTMENT</label>
              <br />
              <input type="number" defaultValue={10000}/>
            </div>
        
            <div>
              <label>ANNUAL INVESTMENT </label>
              <br />
              <input type="number" defaultValue={300} />
            </div>
        </div>
        
        <div className='bottom'>
          <div>
            <label>EXPECTED RETURN</label>
            <br />
            <input type="number" defaultValue={5.5} />
          </div>

          <div>
            <label>DURATION</label>
            <br />
            <input type="number" defaultValue={12} />
          </div>
        </div>
        

    </div>
    );
}

