'use client';

import { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import {
  Box,
  Button,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Grid,
  IconButton,
  Tooltip,
  Avatar,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Category,
} from '@mui/icons-material';
import ConfirmDialog from '@/components/common/ConfirmDialog';

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: '',
    image: '',
  });

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://api.escuelajs.co/api/v1/categories');
      const data = await res.json();
      setCategories(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleOpenCreate = () => {
    setSelectedCategory(null);
    setForm({ name: '', image: '' });
    setError('');
    setSuccess('');
    setDialogOpen(true);
  };

  const handleOpenEdit = (category) => {
    setSelectedCategory(category);
    setForm({
      name: category.name,
      image: category.image || '',
    });
    setError('');
    setSuccess('');
    setDialogOpen(true);
  };

  const handleSave = async () => {
    setError('');
    if (!form.name) {
      setError('Category name is required.');
      return;
    }

    setSaving(true);
    try {
      const url = selectedCategory
        ? `https://api.escuelajs.co/api/v1/categories/${selectedCategory.id}`
        : 'https://api.escuelajs.co/api/v1/categories/';

      const method = selectedCategory ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          image: form.image || 'https://placehold.co/600x400',
        }),
      });

      if (res.ok) {
        setSuccess(
          selectedCategory
            ? 'Category updated successfully!'
            : 'Category created successfully!'
        );
        fetchCategories();
        setTimeout(() => {
          setDialogOpen(false);
          setSuccess('');
        }, 1500);
      } else {
        setError('Failed to save category. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    try {
      await fetch(
        `https://api.escuelajs.co/api/v1/categories/${selectedCategory.id}`,
        { method: 'DELETE' }
      );
      setConfirmOpen(false);
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <MainLayout>
      <Box>
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h4" fontWeight={700}>
              Categories
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage your categories here
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={handleOpenCreate}
            sx={{ px: 3, py: 1.2 }}
          >
            Add Category
          </Button>
        </Box>

        {/* Categories Grid */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {categories.map((category) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={category.id}>
                <Card
                  sx={{
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0px 8px 25px rgba(0,0,0,0.12)',
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    {/* Category Image */}
                    <Avatar
                      src={category.image}
                      variant="rounded"
                      sx={{
                        width: '100%',
                        height: 120,
                        mb: 2,
                        borderRadius: 2,
                      }}
                    >
                      <Category sx={{ fontSize: 40 }} />
                    </Avatar>

                    {/* Category Name */}
                    <Typography
                      variant="h6"
                      fontWeight={600}
                      noWrap
                      mb={2}
                    >
                      {category.name}
                    </Typography>

                    {/* Actions */}
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Tooltip title="Edit">
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => handleOpenEdit(category)}
                          sx={{
                            backgroundColor: 'rgba(21,101,192,0.08)',
                            '&:hover': {
                              backgroundColor: 'rgba(21,101,192,0.16)',
                            },
                          }}
                        >
                          <Edit fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title="Delete">
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => {
                            setSelectedCategory(category);
                            setConfirmOpen(true);
                          }}
                          sx={{
                            backgroundColor: 'rgba(198,40,40,0.08)',
                            '&:hover': {
                              backgroundColor: 'rgba(198,40,40,0.16)',
                            },
                          }}
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {/* Create / Edit Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 700, fontSize: '1.25rem' }}>
          {selectedCategory ? 'Edit Category' : 'Create Category'}
        </DialogTitle>
        <DialogContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
              {error}
            </Alert>
          )}
          {success && (
            <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
              {success}
            </Alert>
          )}
          <TextField
            fullWidth
            label="Category Name *"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            sx={{ mt: 1, mb: 3 }}
          />
          <TextField
            fullWidth
            label="Image URL (optional)"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            placeholder="https://example.com/image.jpg"
          />
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 1 }}>
          <Button
            onClick={() => setDialogOpen(false)}
            variant="outlined"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            disabled={saving}
            startIcon={
              saving ? <CircularProgress size={18} color="inherit" /> : null
            }
          >
            {saving ? 'Saving...' : selectedCategory ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        open={confirmOpen}
        title="Delete Category"
        message={`Are you sure you want to delete "${selectedCategory?.name}"? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </MainLayout>
  );
}