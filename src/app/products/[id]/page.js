'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  CircularProgress,
  Alert,
  Divider,
  Grid,
} from '@mui/material';
import {
  ArrowBack,
  Edit,
  Delete,
  AttachMoney,
  Category,
} from '@mui/icons-material';
import ConfirmDialog from '@/components/common/ConfirmDialog';

export default function ProductDetailPage() {
  const router = useRouter();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(
          `https://api.escuelajs.co/api/v1/products/${id}`
        );
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError('Failed to load product details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    try {
      await fetch(`https://api.escuelajs.co/api/v1/products/${id}`, {
        method: 'DELETE',
      });
      router.push('/products');
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '60vh',
          }}
        >
          <CircularProgress />
        </Box>
      </MainLayout>
    );
  }

  if (error || !product) {
    return (
      <MainLayout>
        <Alert severity="error">{error || 'Product not found.'}</Alert>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Box>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => router.push('/products')}
            variant="outlined"
          >
            Back
          </Button>
          <Box>
            <Typography variant="h4" fontWeight={700}>
              Product Detail
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Viewing product #{id}
            </Typography>
          </Box>
        </Box>

        <Grid container spacing={3}>
          {/* Product Image */}
          <Grid item xs={12} md={5}>
            <Card>
              <Box
                component="img"
                src={product.images?.[0]}
                alt={product.title}
                onError={(e) => {
                  e.target.src = 'https://placehold.co/600x400';
                }}
                sx={{
                  width: '100%',
                  height: 350,
                  objectFit: 'cover',
                  borderRadius: 2,
                }}
              />
            </Card>
          </Grid>

          {/* Product Info */}
          <Grid item xs={12} md={7}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 4 }}>

                {/* Title */}
                <Typography variant="h4" fontWeight={700} mb={2}>
                  {product.title}
                </Typography>

                <Divider sx={{ mb: 3 }} />

                {/* Price */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <AttachMoney color="primary" />
                  <Typography variant="h5" fontWeight={700} color="primary">
                    ${product.price}
                  </Typography>
                </Box>

                {/* Category */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <Category color="secondary" />
                  <Chip
                    label={product.category?.name}
                    color="secondary"
                    variant="outlined"
                    size="medium"
                  />
                </Box>

                {/* Description */}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  fontWeight={600}
                  mb={1}
                >
                  Description
                </Typography>
                <Typography variant="body1" mb={4} lineHeight={1.8}>
                  {product.description}
                </Typography>

                <Divider sx={{ mb: 3 }} />

                {/* Product ID */}
                <Typography variant="body2" color="text.secondary" mb={4}>
                  Product ID: <strong>#{product.id}</strong>
                </Typography>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button
                    variant="contained"
                    startIcon={<Edit />}
                    onClick={() => router.push(`/products/edit/${id}`)}
                    sx={{ px: 3 }}
                  >
                    Edit Product
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<Delete />}
                    onClick={() => setConfirmOpen(true)}
                    sx={{ px: 3 }}
                  >
                    Delete Product
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Confirm Delete */}
      <ConfirmDialog
        open={confirmOpen}
        title="Delete Product"
        message="Are you sure you want to delete this product? This action cannot be undone."
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </MainLayout>
  );
}