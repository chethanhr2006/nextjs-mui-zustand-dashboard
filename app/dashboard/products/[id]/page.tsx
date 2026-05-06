"use client";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import InventoryOutlinedIcon from "@mui/icons-material/InventoryOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { useProductsStore } from "@/store/products-store";

function SpecItem({ label, value }: { label: string; value?: string | number }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
        {label}
      </Typography>
      <Typography sx={{ fontWeight: 800 }}>{value ?? "Not available"}</Typography>
    </Box>
  );
}

export default function ProductDetailPage() {
  const params = useParams<{ id: string }>();
  const { selectedProduct, detailLoading, error, fetchProductById } = useProductsStore();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    fetchProductById(params.id);
  }, [fetchProductById, params.id]);

  const images = useMemo(
    () => (selectedProduct?.images?.length ? selectedProduct.images : [selectedProduct?.thumbnail ?? ""]),
    [selectedProduct],
  );
  const activeImageUrl = images[activeImage] ?? images[0];
  const dimensions = selectedProduct?.dimensions
    ? `${selectedProduct.dimensions.width} x ${selectedProduct.dimensions.height} x ${selectedProduct.dimensions.depth}`
    : undefined;

  return (
    <>
      <PageHeader
        title="Product Details"
        action={
          <Button component={Link} href="/dashboard/products" startIcon={<ArrowBackIcon />} variant="outlined">
            Back to Products
          </Button>
        }
      />

      {error ? <Alert severity="error">{error}</Alert> : null}

      {detailLoading || !selectedProduct ? (
        <Stack sx={{ minHeight: 320, alignItems: "center", justifyContent: "center" }}>
          <CircularProgress />
        </Stack>
      ) : (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <Paper elevation={0} sx={{ p: 2, border: "1px solid", borderColor: "divider" }}>
              <Box sx={{ position: "relative", aspectRatio: "1 / 1", bgcolor: "#eef1f5", borderRadius: 1, overflow: "hidden" }}>
                <Image
                  src={activeImageUrl}
                  alt={selectedProduct.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 50vw"
                  loading="eager"
                  style={{ objectFit: "contain", padding: 24 }}
                />
              </Box>
              <Stack direction="row" spacing={1} sx={{ overflowX: "auto", mt: 1.5, pb: 0.5 }}>
                {images.map((image, index) => (
                  <Button
                    key={`${image}-${index}`}
                    onClick={() => setActiveImage(index)}
                    variant={activeImage === index ? "contained" : "outlined"}
                    sx={{ width: 72, minWidth: 72, height: 72, p: 0.5 }}
                    aria-label={`Show product image ${index + 1}`}
                  >
                    <Box sx={{ position: "relative", width: "100%", height: "100%" }}>
                      <Image src={image} alt="" fill sizes="72px" style={{ objectFit: "contain" }} />
                    </Box>
                  </Button>
                ))}
              </Stack>
            </Paper>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={3}>
              <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider" }}>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
                    <Chip label={selectedProduct.category} />
                    {selectedProduct.brand ? <Chip label={selectedProduct.brand} variant="outlined" /> : null}
                  </Stack>
                  <Box>
                    <Typography variant="h4" sx={{ fontWeight: 900 }}>
                      {selectedProduct.title}
                    </Typography>
                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                      {selectedProduct.description}
                    </Typography>
                  </Box>
                  <Stack direction="row" spacing={2} sx={{ alignItems: "center", justifyContent: "space-between" }}>
                    <Typography variant="h4" sx={{ fontWeight: 900 }}>
                      ${selectedProduct.price.toFixed(2)}
                    </Typography>
                    <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                      <StarRoundedIcon sx={{ color: "#bd7d00" }} />
                      <Typography sx={{ fontWeight: 900 }}>{selectedProduct.rating}</Typography>
                    </Stack>
                  </Stack>
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                    <Chip icon={<InventoryOutlinedIcon />} label={`${selectedProduct.stock} in stock`} />
                    <Chip icon={<LocalShippingOutlinedIcon />} label={selectedProduct.shippingInformation ?? "Shipping available"} />
                  </Stack>
                </Stack>
              </Paper>

              <Paper elevation={0} sx={{ p: 3, border: "1px solid", borderColor: "divider" }}>
                <Typography variant="h6" sx={{ mb: 2, fontWeight: 900 }}>
                  Specs
                </Typography>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 6 }}>
                    <SpecItem label="SKU" value={selectedProduct.sku} />
                  </Grid>
                  <Grid size={{ xs: 6 }}>
                    <SpecItem label="Weight" value={selectedProduct.weight ? `${selectedProduct.weight} kg` : undefined} />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <SpecItem label="Dimensions" value={dimensions} />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Divider />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <SpecItem label="Warranty" value={selectedProduct.warrantyInformation} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <SpecItem label="Return policy" value={selectedProduct.returnPolicy} />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <SpecItem label="Minimum order" value={selectedProduct.minimumOrderQuantity} />
                  </Grid>
                </Grid>
              </Paper>
            </Stack>
          </Grid>
        </Grid>
      )}
    </>
  );
}
