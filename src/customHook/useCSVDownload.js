import { useState, useCallback } from 'react';
import { transformDataForCSV, generateCSVFilename } from '@/utils/csvUtils';


const useCSVDownload = ({ transformFn, baseFilename = 'export', headers = [] }) => {
  const [csvData, setCsvData] = useState([]);
  const [csvFileName, setCsvFileName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const prepareCSVData = useCallback((data, transformOptions = {}) => {
    if (!data || data.length === 0) {
      return [];
    }

    return transformFn 
      ? transformDataForCSV(data, transformFn, transformOptions)
      : data;
  }, [transformFn]);

  const downloadCSV = useCallback(async (data, transformOptions = {}) => {
    setIsLoading(true);
    
    try {
      const transformedData = prepareCSVData(data, transformOptions);
      setCsvData(transformedData);
      
      const filename = generateCSVFilename(baseFilename);
      setCsvFileName(filename);
      
      return { data: transformedData, filename };
    } catch (error) {
      console.error('Error preparing CSV data:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [prepareCSVData, baseFilename]);

  const resetCSVData = useCallback(() => {
    setCsvData([]);
    setCsvFileName('');
  }, []);

  return {
    csvData,
    csvFileName,
    headers,
    isLoading,
    prepareCSVData,
    downloadCSV,
    resetCSVData,
  };
};

export default useCSVDownload;
