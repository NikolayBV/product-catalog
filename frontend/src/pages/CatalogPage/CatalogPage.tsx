import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import {Grid, Card, Image, Text, Group, Badge, Pagination, Select, NumberInput, Center} from '@mantine/core';
import {getProducts} from "../../api/client";
import {formatImgUrl} from "../../utils/functions";
import {Product} from "../../utils/interfaces";

export const CatalogPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '12', 10);
    const search = searchParams.get('search') || '';
    const minPrice = searchParams.get('minPrice') ? parseFloat(searchParams.get('minPrice')!) : undefined;
    const maxPrice = searchParams.get('maxPrice') ? parseFloat(searchParams.get('maxPrice')!) : undefined;
    const sortBy = searchParams.get('sortBy') || 'name';
    const sortOrder = searchParams.get('sortOrder') as 'ASC' | 'DESC' || 'ASC';

    const { data: products, isLoading } = useQuery({
        queryKey: ['products', { page, limit, search, minPrice, maxPrice, sortBy, sortOrder }],
        queryFn: () => getProducts({ page, limit, search, minPrice, maxPrice, sortBy, sortOrder }),
    });

    const handlePageChange = (newPage: number) => {
        setSearchParams(prev => {
            prev.set('page', newPage.toString());
            return prev;
        });
    };

    const handleSortChange = (value: string | null) => {
        if (!value) return;

        const [sortBy, sortOrder] = value.split(':');
        setSearchParams(prev => {
            prev.set('sortBy', sortBy);
            prev.set('sortOrder', sortOrder);
            return prev;
        });
    };

    const handlePriceFilter = (min?: number, max?: number) => {
        setSearchParams(prev => {
            if (min !== undefined) prev.set('minPrice', min.toString());
            else prev.delete('minPrice');

            if (max !== undefined) prev.set('maxPrice', max.toString());
            else prev.delete('maxPrice');

            prev.set('page', '1');
            return prev;
        });
    };
    if (isLoading) return <div>Загрузка...</div>;
    
    if (!products?.data) return <div>Товары не найдены</div>;
    
    return (
        <div>
            <Group mb="md" justify="space-between">
                <Select
                    label="Сортировка"
                    value={`${sortBy}:${sortOrder}`}
                    onChange={handleSortChange}
                    data={[
                        { value: 'name:ASC', label: 'По названию (А-Я)' },
                        { value: 'name:DESC', label: 'По названию (Я-А)' },
                        { value: 'price:ASC', label: 'По цене (возрастание)' },
                        { value: 'price:DESC', label: 'По цене (убывание)' },
                    ]}
                />

                <Group>
                    <NumberInput
                        label="Минимальная цена"
                        value={minPrice || ''}
                        onChange={(value) => handlePriceFilter(typeof value === 'number' ? value : undefined, maxPrice)}
                        min={0}
                        placeholder="Любая"
                    />
                    <NumberInput
                        label="Максимальная цена"
                        value={maxPrice || ''}
                        onChange={(value) => handlePriceFilter(minPrice, typeof value === 'number' ? value : undefined)}
                        min={0}
                        placeholder="Любая"
                    />
                </Group>
            </Group>

            <Grid>
                {products.data.map((product: Product) => (
                    <Grid.Col key={product.id} span={{ base: 12, sm: 6, md: 4, lg: 3 }}>
                        <Card shadow="sm" padding="lg" radius="md" withBorder onClick={() => window.location.href = `/products/${product.id}`}>
                            <Card.Section>
                                <Image
                                    src={formatImgUrl(product.image)}
                                    height={160}
                                    alt={product.name}
                                />
                            </Card.Section>

                            <Group justify="space-between" mt="md" mb="xs">
                                <Text fw={500}>{product.name}</Text>
                                {product.salePrice ? (
                                    <Group gap="xs">
                                        <Text td="line-through" c="dimmed">{product.price} ₽</Text>
                                        <Badge color="red">{product.salePrice} ₽</Badge>
                                    </Group>
                                ) : (
                                    <Badge color="blue">{product.price} ₽</Badge>
                                )}
                            </Group>

                            <Text size="sm" c="dimmed" lineClamp={2}>
                                {product.description}
                            </Text>
                        </Card>
                    </Grid.Col>
                ))}
            </Grid>
            {products.data && products.count > 0 && (
                <Center mt="xl">
                    <Pagination
                        value={page}
                        onChange={handlePageChange}
                        total={Math.ceil(products.count / limit)}
                        siblings={1}
                        boundaries={1}
                        withEdges
                    />
                </Center>
            )}
        </div>
    );
};