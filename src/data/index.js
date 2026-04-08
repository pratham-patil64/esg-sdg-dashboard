import { oracleData } from './oracle';
import { walmartData } from './walmart';
import { tcsData } from './tcs';
import { jioData } from './jio';

export const companiesData = [oracleData, walmartData, tcsData, jioData];

export const getCompanyData = (name) => companiesData.find(c => c.name === name);
