import { useEffect, useState } from "react";
import EarthquakesMap from "@/components/EarthquakesMap";
import { fetchQuakes, searchQuakes } from '@/services/earthquakes';
import { type EarthquakeUsgsGovResponse } from '@/types/earthquake';
import EarthquakesForm from '@/components/EarthquakesForm';

function EarthquakesContainer() {
    const [data, setData] = useState<EarthquakeUsgsGovResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => { 
        let cancelled = false;
        async function fetchData() {
            try {
                const response = await fetchQuakes();

                if (!cancelled) {
                    setData(response);
                }
            } catch (err) {
                if (!cancelled) {
                    setError(err as Error);
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        fetchData();
        return () => {
            cancelled = true;
        };
    }, []);

    const onFilter = (event: React.SubmitEvent<HTMLFormElement>) => {
        searchQuakes(event)
          .then((json) => {
            setData(json);
        });
    }

    return (
        <div className="EarthquakesContainer">
        <h1><span role="img" aria-label="Globe">🌐</span> Earthquake Mapper </h1>
        <div>
            For control:
            { loading && (<>Loading...</>)}
            { error && (<>Error: {error?.message}</>)}
            { data && (<>{data.features.length} earthquakes found.</>)}
        </div>
        <div className="wrapper">
            <EarthquakesForm onFilter={onFilter} />
            <EarthquakesMap data={data} />
        </div>
        
        <p>
            This app was created based on <strong>Matthew Thorry</strong> work.
            {' '} Checkout {' '}
            <a href="https://github.com/saulobr88/earthquakes-mapper" 
            target="_blank" rel="noopener noreferrer">My GitHub repo
            </a> for more information about it.
            Feel free to contact me using {' '}
            <a href="https://www.linkedin.com/in/saulo-gomes-61175125" target="_blank" rel="noopener noreferrer">
            LinkedIn</a>.
            </p>
        </div>
    );
}

export default EarthquakesContainer;
