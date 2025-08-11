import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button, Group, Modal, Table, TextInput, Title, ActionIcon, FileInput, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconEdit, IconTrash } from '@tabler/icons-react';
import {getProducts, deleteProduct, uploadProductImage, deleteProductImage} from "../../api/client";
import {ProductForm} from "../../components/ProductForm";
import {Product} from "../../utils/interfaces";

export const AdminProductsPage = () => {
    const queryClient = useQueryClient();
    const [opened, { open, close }] = useDisclosure(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const { data: products, isLoading } = useQuery({
        queryKey: ['admin-products'],
        queryFn: () => getProducts({ limit: 100 }),
    });

    const deleteMutation = useMutation({
        mutationFn: deleteProduct,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-products'] });
        }
    });

    const uploadImageMutation = useMutation({
        mutationFn: ({ id, file }: { id: string; file: File }) => uploadProductImage(id, file),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-products'] });
        }
    });

    const deleteImageMutation = useMutation({
        mutationFn: ({ id }: { id: string; }) => deleteProductImage(id),
        onSuccess: (_, variables) => {
            queryClient.setQueryData(['admin-products'], (oldData: Product[] | undefined) => {
                if (!oldData) return oldData;
                return oldData.map(product =>
                    product.id === variables.id ? { ...product, image: null } : product
                );
            });
            queryClient.invalidateQueries({ queryKey: ['admin-products'] });
        }
    });

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        open();
    };

    const handleCreate = () => {
        setEditingProduct(null);
        open();
    };

    const handleImageUpload = (id: string, file: File | null) => {
        if (file) {
            uploadImageMutation.mutate({ id, file });
        }
    };
    const handleDeleteUpload = (id: string) => {
        if (id) {
            deleteImageMutation.mutate({ id });
        }
    };
    const filteredProducts = products?.data.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.sku.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <Title mb="xl">Управление товарами</Title>

            <Group justify="space-between" mb="md">
                <TextInput
                    placeholder="Поиск по названию или артикулу..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.currentTarget.value)}
                    style={{ flex: 1 }}
                />
                <Button onClick={handleCreate}>Добавить товар</Button>
            </Group>

            <Table striped highlightOnHover>
                <Table.Thead>
                    <Table.Tr>
                        <Table.Th>Артикул</Table.Th>
                        <Table.Th>Название</Table.Th>
                        <Table.Th>Цена</Table.Th>
                        <Table.Th>Действия</Table.Th>
                    </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                    {filteredProducts?.map((product) => (
                        <Table.Tr key={product.id}>
                            <Table.Td>{product.sku}</Table.Td>
                            <Table.Td>{product.name}</Table.Td>
                            <Table.Td>
                                {product.salePrice ? (
                                    <Group gap="xs">
                                        <Text td="line-through" c="dimmed">{product.price} ₽</Text>
                                        <Text c="red">{product.salePrice} ₽</Text>
                                    </Group>
                                ) : (
                                    <Text>{product.price} ₽</Text>
                                )}
                            </Table.Td>
                            <Table.Td>
                                <Group>
                                    <ActionIcon variant="subtle" onClick={() => handleEdit(product)}>
                                        <IconEdit size={16} />
                                    </ActionIcon>

                                    <FileInput
                                        size="xs"
                                        accept="image/png,image/jpeg"
                                        onChange={(file) => handleImageUpload(product.id, file)}
                                        placeholder="Фото"
                                    />
                                    <Button
                                        variant={'outline'}
                                        size="xs"
                                        onClick={() => handleDeleteUpload(product.id)}
                                        disabled={!product.image}
                                    >
                                        Удалить фото
                                    </Button>

                                    <ActionIcon
                                        variant="subtle"
                                        color="red"
                                        onClick={() => deleteMutation.mutate(product.id)}
                                    >
                                        <IconTrash size={16} />
                                    </ActionIcon>
                                </Group>
                            </Table.Td>
                        </Table.Tr>
                    ))}
                </Table.Tbody>
            </Table>

            <Modal
                opened={opened}
                onClose={close}
                title={editingProduct ? 'Редактирование товара' : 'Создание товара'}
                size="lg"
            >
                <ProductForm
                    product={editingProduct}
                    onSuccess={() => {
                        close();
                        queryClient.invalidateQueries({ queryKey: ['admin-products'] });
                    }}
                />
            </Modal>
        </div>
    );
};