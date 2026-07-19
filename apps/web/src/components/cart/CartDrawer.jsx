import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Drawer, Box, Typography, IconButton, Divider, Button, List, ListItem, ListItemText, ListItemAvatar, Avatar } from '@mui/material';
import { removeFromCart, clearCart } from '../../store/cartSlice';
import { useNavigate } from 'react-router-dom';

const CartDrawer = ({ open, onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalAmount } = useSelector((state) => state.cart);

  return (
    <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ sx: { width: { xs: '100%', sm: 400 } } }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6" fontWeight="bold">Shopping Cart</Typography>
        <Button onClick={onClose} size="small" color="inherit">Close</Button>
      </Box>
      <Divider />
      
      <Box sx={{ p: 2, flexGrow: 1, overflowY: 'auto' }}>
        {items.length === 0 ? (
          <Typography color="text.secondary" align="center" sx={{ mt: 4 }}>
            Your cart is empty.
          </Typography>
        ) : (
          <List>
            {items.map((item) => (
              <ListItem 
                key={item._id} 
                secondaryAction={
                  <Button edge="end" onClick={() => dispatch(removeFromCart(item._id))} color="error" size="small">
                    Remove
                  </Button>
                }
                sx={{ mb: 2, bgcolor: 'background.paper', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}
              >
                <ListItemAvatar>
                  <Avatar src={item.imageUrl} variant="rounded" sx={{ width: 60, height: 60, mr: 2 }} />
                </ListItemAvatar>
                <ListItemText 
                  primary={<Typography variant="subtitle2" noWrap>{item.name}</Typography>}
                  secondary={`Qty: ${item.quantity} x $${item.price.toFixed(2)}`}
                />
              </ListItem>
            ))}
          </List>
        )}
      </Box>

      {items.length > 0 && (
        <Box sx={{ p: 3, borderTop: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
            <Typography variant="h6">Total:</Typography>
            <Typography variant="h6" color="primary.main" fontWeight="bold">
              ${totalAmount.toFixed(2)}
            </Typography>
          </Box>
          <Button 
            fullWidth 
            variant="contained" 
            color="primary" 
            size="large" 
            sx={{ mb: 2 }}
            onClick={() => {
              onClose();
              navigate('/checkout');
            }}
          >
            Checkout
          </Button>
          <Button fullWidth variant="text" color="inherit" onClick={() => dispatch(clearCart())}>
            Clear Cart
          </Button>
        </Box>
      )}
    </Drawer>
  );
};

export default CartDrawer;
