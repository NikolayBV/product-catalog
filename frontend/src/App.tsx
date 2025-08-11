import { MantineProvider, AppShell, NavLink, Text } from '@mantine/core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Link, Routes, Route, Navigate } from 'react-router-dom';
import {CatalogPage} from "./pages/CatalogPage/CatalogPage";
import {ProductPage} from "./pages/ProductPage/ProductPage";
import {AdminProductsPage} from "./pages/AdminProductsPage/AdminProductsPage";

const queryClient = new QueryClient();

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <MantineProvider>
                <AppShell padding="md" header={{height: 60}} footer={{height: 60}}>
                    <AppShell.Header>
                        <nav style={{
                            display: 'flex',
                            gap: '20px',
                            padding: '0 20px',
                            height: '100%',
                            alignItems: 'center'
                        }}>
                            <NavLink component={Link} to="/products" label="Каталог"/>
                            <NavLink component={Link} to="/admin/products" label="Управление товарами"/>
                        </nav>
                    </AppShell.Header>

                    <AppShell.Main style={{minHeight: 'calc(100vh - 120px)', position: 'relative'}}>
                        <Routes>
                            <Route path="/" element={<Navigate to="/products"/>}/>
                            <Route path="/products" element={<CatalogPage/>}/>
                            <Route path="/products/:id" element={<ProductPage/>}/>
                            <Route path="/admin/products" element={<AdminProductsPage/>}/>
                            <Route path="/admin/products/:id" element={<AdminProductsPage/>}/>
                        </Routes>
                    </AppShell.Main>

                    <AppShell.Footer>
                        <Text ta="center">© {new Date().getFullYear()} Магазин. Все права защищены.</Text>
                    </AppShell.Footer>
                </AppShell>
                <ReactQueryDevtools initialIsOpen={false}/>
            </MantineProvider>
        </QueryClientProvider>
    );
}

export default App;