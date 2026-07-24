import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminProducts, createProduct, deleteProduct } from '../../../store/adminProductSlice';
import { fetchAdminCategories } from '../../../store/categorySlice';
import { Box, Typography, Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem } from '@mui/material';

const ProductsList = () => {
  const dispatch = useDispatch();
  const { items: products, status: prodStatus } = useSelector((state) => state.adminProducts);
  const { items: categories, status: catStatus } = useSelector((state) => state.categories);
  
  const [open, setOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', category: '', stock: '' });

  useEffect(() => {
    if (prodStatus === 'idle') dispatch(fetchAdminProducts());
    if (catStatus === 'idle') dispatch(fetchAdminCategories());
  }, [prodStatus, catStatus, dispatch]);

  const handleCreate = async () => {
    await dispatch(createProduct({
      ...newProduct,
      price: Number(newProduct.price),
      stock: Number(newProduct.stock)
    }));
    setOpen(false);
    setNewProduct({ name: '', description: '', price: '', category: '', stock: '' });
  };

  return (
    <Box sx={{ p: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" fontWeight="bold">Products Inventory</Typography>
        <Button variant="contained" color="secondary" onClick={() => setOpen(true)}>Add Product</Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><strong>Name</strong></TableCell>
              <TableCell><strong>Price</strong></TableCell>
              <TableCell><strong>Stock</strong></TableCell>
              <TableCell><strong>Category</strong></TableCell>
              <TableCell align="right"><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {products.map((prod) => (
              <TableRow key={prod._id}>
                <TableCell>{prod.name}</TableCell>
                <TableCell>${prod.price?.toFixed(2)}</TableCell>
                <TableCell>{prod.stock}</TableCell>
                <TableCell>{prod.category?.name || 'Uncategorized'}</TableCell>
                <TableCell align="right">
                  <Button color="error" size="small" onClick={() => dispatch(deleteProduct(prod._id))}>
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {products.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} align="center">No products found.</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add New Product</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus margin="dense" label="Product Name" fullWidth
            value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
          />
          <TextField
            margin="dense" label="Price" type="number" fullWidth
            value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
          />
          <TextField
            margin="dense" label="Stock Quantity" type="number" fullWidth
            value={newProduct.stock} onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
          />
          <TextField
            select margin="dense" label="Category" fullWidth
            value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
          >
            {categories.map((cat) => (
              <MenuItem key={cat._id} value={cat._id}>{cat.name}</MenuItem>
            ))}
          </TextField>
          <TextField
            margin="dense" label="Description" fullWidth multiline rows={3}
            value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={handleCreate} color="secondary" variant="contained">Create</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProductsList;
