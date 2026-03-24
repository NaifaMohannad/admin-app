'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  MenuItem,
  Alert,
  CircularProgress,
  InputAdornment,
} from '@mui/material';
import {
  ArrowBack,
  Save,
} from '@mui/icons-material';

export default function CreateProductPage() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    title: '',
    price: '',
    description: '',
    categoryId: '',
    images: '',
  });

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch('https://api.escuelajs.co/api/v1/categories');
      const data = await res.json();
      setCategories(data);
    };
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    if (!form.title || !form.price || !form.description || !form.categoryId) {
      setError('Please fill in all required fields.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('https://api.escuelajs.co/api/v1/products/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          price: Number(form.price),
          description: form.description,
          categoryId: Number(form.categoryId),
          images: form.images
            ? [form.images]
            : ['https://placehold.co/600x400'],
        }),
      });

      if (res.ok) {
        setSuccess('Product created successfully!');
        setTimeout(() => router.push('/products'), 1500);
      } else {
        setError('Failed to create product. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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
              Create Product
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Add a new product to your store
            </Typography>
          </Box>
        </Box>

        {/* Form Card */}
        <Card sx={{ maxWidth: 700 }}>
          <CardContent sx={{ p: 4 }}>
            {error && (
              <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                {error}
              </Alert>
            )}
            {success && (
              <Alert severity="success" sx={{ mb: 3, borderRadius: 2 }}>
                {success}
              </Alert>
            )}

            {/* Title */}
            <TextField
              fullWidth
              label="Product Title *"
              name="title"
              value={form.title}
              onChange={handleChange}
              sx={{ mb: 3 }}
            />

            {/* Price */}
            <TextField
              fullWidth
              label="Price *"
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              sx={{ mb: 3 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">$</InputAdornment>
                ),
              }}
            />

            {/* Description */}
            <TextField
              fullWidth
              label="Description *"
              name="description"
              value={form.description}
              onChange={handleChange}
              multiline
              rows={4}
              sx={{ mb: 3 }}
            />

            {/* Category */}
            <TextField
              fullWidth
              select
              label="Category *"
              name="categoryId"
              value={form.categoryId}
              onChange={handleChange}
              sx={{ mb: 3 }}
            >
              {categories.map((cat) => (
                <MenuItem key={cat.id} value={cat.id}>
                  {cat.name}
                </MenuItem>
              ))}
            </TextField>

            {/* Image URL */}
            <TextField
              fullWidth
              label="Image URL (optional)"
              name="images"
              value={form.images}
              onChange={handleChange}
              sx={{ mb: 4 }}
              placeholder="https://example.com/image.jpg"
            />

            {/* Submit Button */}
            <Button
              fullWidth
              variant="contained"
              size="large"
              startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Save />}
              onClick={handleSubmit}
              disabled={loading}
              sx={{ py: 1.5 }}
            >
              {loading ? 'Creating...' : 'Create Product'}
            </Button>
          </CardContent>
        </Card>
      </Box>
    </MainLayout>
  );
}