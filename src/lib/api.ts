import axios from 'axios';

const API_BASE_URL = 'https://smjuthangarai.in/RestApi/restApiPHP.php';

export interface LoginResponse {
  status?: boolean;
  message?: string;
  data?: any;
  // Handle different possible response formats
  success?: boolean;
  error?: string;
}

export interface PriceData {
  success?: boolean;
  message?: string;
  "1gramPrice"?: string;
  "8gramPrice"?: string;
  "1silverPrice"?: string;
  // Handle different possible response formats
  [key: string]: any;
}

export const loginUser = async (mobileNumber: string, password: string): Promise<LoginResponse> => {
  try {
    const response = await axios.get(`${API_BASE_URL}?option=LoginVerifyCustomer&mobileNumber=${mobileNumber}&password=${password}`);
    console.log('Login API Response:', response.data);
    console.log('Response status:', response.status);
    console.log('Response type:', typeof response.data);
    
    // Return the actual response data for debugging
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    throw new Error('Failed to login. Please check your connection.');
  }
};

export const getPriceList = async (): Promise<PriceData> => {
  try {
    const response = await axios.get(`${API_BASE_URL}?option=PriceListToday`);
    console.log('Price API Response:', response.data);
    console.log('Response status:', response.status);
    console.log('Response type:', typeof response.data);
    console.log('Response keys:', Object.keys(response.data || {}));
    
    // Return the actual response data for debugging
    return response.data;
  } catch (error) {
    console.error('Price fetch error:', error);
    throw new Error('Failed to fetch prices. Please check your connection.');
  }
};