import axios from 'axios';
import {ProductFilterParams, Product, ProductsResponse} from "../utils/interfaces";

const apiClient = axios.create({
    baseURL: process.env.REACT_APP_BASE_URL,
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getProducts = async (params?: ProductFilterParams): Promise<ProductsResponse> => {
    const response = await apiClient.get<ProductsResponse>('/products', { params });
    return response.data;
};

export const getProduct = async (id: string): Promise<Product> => {
    const response = await apiClient.get<Product>(`/products/${id}`);
    return response.data;
};

export const createProduct = async (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> => {
    const response = await apiClient.post<Product>('/products', product);
    return response.data;
};

export const updateProduct = async (id: string, product: Partial<Product>): Promise<Product> => {
    const response = await apiClient.patch<Product>(`/products/${id}`, product);
    return response.data;
};

export const deleteProduct = async (id: string): Promise<void> => {
    await apiClient.delete(`/products/${id}`);
};

export const uploadProductImage = async (id: string, file: File): Promise<{ imageUrl: string }> => {
    const formData = new FormData();
    formData.append('file', file);

    const response = await apiClient.post(`/products/${id}/upload`, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};

export const deleteProductImage = async (id: string): Promise<{ imageUrl: string }> => {
    const response = await apiClient.delete(`/products/${id}/upload`);
    return response.data;
};