import { minMagnitude, getStartDateToInputCalendar, getEndDateToInputCalendar } from "@/services/earthquakes";

interface EarthquakesFormProps {
    onFilter: (event: React.SubmitEvent<HTMLFormElement>) => void;
}

export function EarthquakesForm({ onFilter }: EarthquakesFormProps) {
    
    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        onFilter(event);
    }

    return(
        <div>
        <h3>Filter Earthquakes:</h3>
        <form onSubmit={handleSubmit}>
            <label className="filter-column">Minimum Magnitude</label>
            <br/>
            <select name="magnitude" defaultValue={minMagnitude}>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
            <option value="6">6</option>
            <option value="7">7</option>
            <option value="8">8</option>
            </select>
        <br/>
        <br/>
            <label className="filter-column">Date Range:</label><br/>
            <input type="date" name="min" defaultValue={getStartDateToInputCalendar()} /><br/>
            <input type="date" name="max" defaultValue={getEndDateToInputCalendar()} /><br/>
            <br/>
        <input type="submit" className="myButton"/>
        </form>
        </div>
    )
}

export default EarthquakesForm;