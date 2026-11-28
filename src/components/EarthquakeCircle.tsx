
import { useState } from 'react';
import { Circle } from '@vis.gl/react-google-maps';

import { type EarthquakeUsgsGovResponse, getSingleCoordinateFromFeature } from '@/types/earthquake';

interface EarthquakeCircleProps {
  feature: EarthquakeUsgsGovResponse['features'][number];
  onClick: () => void;
}

function EarthquakeCircle({ feature, onClick }: EarthquakeCircleProps) {
  const [isHovered, setIsHovered] = useState(false);

  const coordinates = getSingleCoordinateFromFeature(feature);

  return (
    <Circle
      center={{
        lat: coordinates.lat,
        lng: coordinates.lng
      }}
      radius={10000}
      fillColor={isHovered ? '#ff5500' : '#ff8800'}
      fillOpacity={isHovered ? 0.5 : 0.3}
      strokeColor={isHovered ? '#0055ff' : '#ff5500'}
      strokeWeight={feature.properties.mag * 2}
      clickable={true}
      onMouseOver={() => setIsHovered(true)}
      onMouseOut={() => setIsHovered(false)}
      onClick={onClick}
    />
  );
}

export default EarthquakeCircle;
