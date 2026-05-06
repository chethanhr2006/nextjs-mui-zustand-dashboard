"use client";

import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { Box, Card, CardActionArea, CardContent, Chip, Stack, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import type { Product } from "@/types/dummyjson";

function ProductCardComponent({ product, eager = false }: { product: Product; eager?: boolean }) {
  return (
    <Card elevation={0} sx={{ height: "100%", border: "1px solid", borderColor: "divider" }}>
      <CardActionArea component={Link} href={`/dashboard/products/${product.id}`} sx={{ height: "100%" }}>
        <Box sx={{ position: "relative", aspectRatio: "4 / 3", bgcolor: "#eef1f5" }}>
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
            loading={eager ? "eager" : "lazy"}
            style={{ objectFit: "contain", padding: 16 }}
          />
        </Box>
        <CardContent>
          <Stack spacing={1.25}>
            <Chip label={product.category} size="small" sx={{ alignSelf: "flex-start", maxWidth: "100%" }} />
            <Typography variant="h6" sx={{ fontWeight: 900 }} noWrap title={product.title}>
              {product.title}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
              <Typography sx={{ fontWeight: 900 }}>${product.price.toFixed(2)}</Typography>
              <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                <StarRoundedIcon fontSize="small" sx={{ color: "#bd7d00" }} />
                <Typography variant="body2" sx={{ fontWeight: 800 }}>
                  {product.rating}
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export const ProductCard = memo(ProductCardComponent);
