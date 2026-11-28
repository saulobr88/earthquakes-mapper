
import { useState } from 'react';
import { APIProvider as MapsApiProdiver,Map } from '@vis.gl/react-google-maps';

import { type EarthquakeUsgsGovResponse} from '@/types/earthquake';

import ModalBox from '@/components/ModalBox';
import EarthquakeCircle from './EarthquakeCircle';

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

interface EarthquakesMapProps {
  data: EarthquakeUsgsGovResponse | null;
}

function EarthquakesMap({ data }: EarthquakesMapProps) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState<React.ReactNode | null>(null);
  const [modalTitle, setModalTitle] = useState<string | null>(null);

  const handleShowModal = ({
    content,
    title
  }: {
    content?: React.ReactNode;
    title?: string;
  }) => {
    setModalContent(content || null);
    setModalTitle(title || null);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
  };

  return (
    <>
      <MapsApiProdiver apiKey={API_KEY}>
        <Map
          style={{ width: '85vw', height: '75vh' }}
          defaultCenter={{ lat: 0, lng: 0 }}
          defaultZoom={3}
          gestureHandling="greedy"
          mapId="hydrid"
        >
          {data?.features.map((feature) => (
            <EarthquakeCircle
              key={feature.id}
              feature={feature}
              onClick={() => handleShowModal({
                content: feature.properties.title
              })}
            />
          ))}
        </Map>
      </MapsApiProdiver>

      {isModalVisible && (
        <ModalBox
          onClose={handleCloseModal}
          content={modalContent}
          title={modalTitle}
        />
      )}
    </>
  );
}

export default EarthquakesMap;
