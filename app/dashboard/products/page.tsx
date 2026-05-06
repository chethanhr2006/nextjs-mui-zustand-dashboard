"use client";

import SearchIcon from "@mui/icons-material/Search";
import {
  Alert,
  Box,
  CircularProgress,
  FormControl,
  Grid,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TablePagination,
  TextField,
  Typography,
} from "@mui/material";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { useProductsStore } from "@/store/products-store";

export default function ProductsPage() {
  const {
    products,
    categories,
    total,
    limit,
    skip,
    search,
    category,
    loading,
    error,
    fetchProducts,
    fetchCategories,
    setSearch,
    setCategory,
  } = useProductsStore();
  const [query, setQuery] = useState(search);

  useEffect(() => {
    fetchCategories();
    fetchProducts({ limit, skip: 0, search, category });
  }, [category, fetchCategories, fetchProducts, limit, search]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(query);
      fetchProducts({ limit, skip: 0, search: query, category });
    }, 350);

    return () => window.clearTimeout(timer);
  }, [category, fetchProducts, limit, query, setSearch]);

  const page = useMemo(() => Math.floor(skip / limit), [limit, skip]);

  const handleCategoryChange = useCallback(
    (nextCategory: string) => {
      setCategory(nextCategory);
      setSearch("");
      setQuery("");
      fetchProducts({ limit, skip: 0, search: "", category: nextCategory });
    },
    [fetchProducts, limit, setCategory, setSearch],
  );

  const handlePageChange = useCallback(
    (_event: unknown, nextPage: number) => {
      fetchProducts({ limit, skip: nextPage * limit, search: query, category });
    },
    [category, fetchProducts, limit, query],
  );

  const handleRowsPerPageChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const nextLimit = Number(event.target.value);
      fetchProducts({ limit: nextLimit, skip: 0, search: query, category });
    },
    [category, fetchProducts, query],
  );

  return (
    <>
      <PageHeader title="Products" subtitle="Browse products with search, category filtering, and API pagination." />

      <Paper elevation={0} sx={{ p: 2, mb: 2, border: "1px solid", borderColor: "divider" }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <TextField
            label="Search products"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            fullWidth
            disabled={Boolean(category)}
            helperText={category ? "Clear category to use text search." : " "}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              },
            }}
          />
          <FormControl fullWidth sx={{ maxWidth: { md: 320 } }}>
            <InputLabel id="category-label">Category</InputLabel>
            <Select
              labelId="category-label"
              label="Category"
              value={category}
              onChange={(event) => handleCategoryChange(event.target.value)}
            >
              <MenuItem value="">All categories</MenuItem>
              {categories.map((item) => (
                <MenuItem key={item.slug} value={item.slug}>
                  {item.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Paper>

      {error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : null}

      {loading ? (
        <Stack sx={{ minHeight: 320, alignItems: "center", justifyContent: "center" }}>
          <CircularProgress />
        </Stack>
      ) : products.length > 0 ? (
        <Grid container spacing={2.5}>
          {products.map((product, index) => (
            <Grid key={product.id} size={{ xs: 12, sm: 6, lg: 4, xl: 3 }}>
              <ProductCard product={product} eager={index === 0} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <Paper elevation={0} sx={{ p: 4, border: "1px solid", borderColor: "divider", textAlign: "center" }}>
          <Typography sx={{ fontWeight: 800 }}>No products found</Typography>
          <Typography color="text.secondary">Try a different search term or category.</Typography>
        </Paper>
      )}

      <TablePagination
        component="div"
        count={total}
        page={page}
        onPageChange={handlePageChange}
        rowsPerPage={limit}
        onRowsPerPageChange={handleRowsPerPageChange}
        rowsPerPageOptions={[10, 20, 30]}
      />
    </>
  );
}
