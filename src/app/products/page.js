'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import {
  Box,
  Button,
  Typography,
  Chip,
  IconButton,
  Tooltip,
  Avatar,
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import {
  Add,
  Edit,
  Delete,
} from '@mui/icons-material';
import ConfirmDialog from '@/components/common/ConfirmDialog';

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetchProducts = async (page, pageSize) => {
    setLoading(true);
    try {
      const offset = page * pageSize;
      const res = await fetch(
        `https://api.escuelajs.co/api/v1/products?offset=${offset}&limit=${pageSize}`
      );
      const data = await res.json();
      setProducts(data);

      // Get total count
      const totalRes = await fetch(
        'https://api.escuelajs.co/api/v1/products?offset=0&limit=200'
      );
      const totalData = await totalRes.json();
      setTotalProducts(totalData.length);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(paginationModel.page, paginationModel.pageSize);
  }, [paginationModel]);

  const handleDelete = async () => {
    try {
      await fetch(`https://api.escuelajs.co/api/v1/products/${selectedId}`, {
        method: 'DELETE',
      });
      setConfirmOpen(false);
      fetchProducts(paginationModel.page, paginationModel.pageSize);
    } catch (err) {
      console.error(err);
    }
  };

  const columns = [
    {
      field: 'images',
      headerName: 'Image',
      width: 80,
      renderCell: (params) => (
        <Avatar
          src={params.value?.[0]}
          variant="rounded"
          sx={{ width: 40, height: 40 }}
        />
      ),
      sortable: false,
    },
    {
  field: 'title',
  headerName: 'Product Name',
  flex: 1,
  minWidth: 180,
  renderCell: (params) => (
    <Typography
      sx={{
        cursor: 'pointer',
        color: 'primary.main',
        fontWeight: 600,
        '&:hover': { textDecoration: 'underline' },
      }}
      onClick={() => router.push(`/products/${params.row.id}`)}
    >
      {params.value}
    </Typography>
  ),
},
    {
      field: 'price',
      headerName: 'Price',
      width: 100,
      renderCell: (params) => (
        <Typography fontWeight={600} color="primary">
          ${params.value}
        </Typography>
      ),
    },
    {
      field: 'category',
      headerName: 'Category',
      width: 150,
      renderCell: (params) => (
        <Chip
          label={params.value?.name}
          size="small"
          color="secondary"
          variant="outlined"
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Tooltip title="Edit">
            <IconButton
              size="small"
              color="primary"
              onClick={() => router.push(`/products/edit/${params.row.id}`)}
            >
              <Edit fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton
              size="small"
              color="error"
              onClick={() => {
                setSelectedId(params.row.id);
                setConfirmOpen(true);
              }}
            >
              <Delete fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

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
              Products
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage your products here
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => router.push('/products/create')}
            sx={{ px: 3, py: 1.2 }}
          >
            Add Product
          </Button>
        </Box>

        {/* DataGrid */}
        <DataGrid
          rows={products}
          columns={columns}
          loading={loading}
          rowCount={totalProducts}
          pageSizeOptions={[5, 10, 20]}
          paginationModel={paginationModel}
          paginationMode="server"
          onPaginationModelChange={setPaginationModel}
          disableRowSelectionOnClick
          autoHeight
          sx={{
            '& .MuiDataGrid-row:hover': {
              backgroundColor: 'rgba(21, 101, 192, 0.04)',
            },
          }}
        />
      </Box>

      {/* Confirm Delete Dialog */}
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