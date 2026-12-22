import { products, settings } from './products';

export const useCatalog = () => ({ products, settings, loading: false, error: '' });
