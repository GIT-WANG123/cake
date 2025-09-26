<template>
  <view class="container">
    <view v-if="cartItems.length === 0" class="empty-cart">
      <text class="empty-text">您的购物车为空</text>
      <button class="go-shopping-btn" @click="goShopping">去购物</button>
    </view>
    <view v-else class="cart-container">
      <view class="cart-item" v-for="(item, index) in cartItems" :key="index">
        <image :src="item.image" class="product-image" @click="viewDetail(item.id)"></image>
        <view class="product-info">
          <text class="product-name">{{ item.name }}</text>
          <text class="product-price">¥{{ item.price }}</text>
          <view class="quantity-controls">
            <button @click="decreaseQuantity(index)" class="quantity-button">-</button>
            <text class="quantity-value">{{ item.quantity }}</text>
            <button @click="increaseQuantity(index)" class="quantity-button">+</button>
          </view>
        </view>
        <text class="item-total">¥{{ (item.price * item.quantity) }}</text>
        <button @click="removeFromCart(index)" class="remove-button">移除</button>
      </view>
      <view class="total-section">
        <text class="total-label">总计:</text>
        <text class="total-price">¥{{ totalPrice }}</text>
      </view>
      <button @click="checkout" class="checkout-button">结算</button>
    </view>
  </view>
</template>

<script>
  export default {
    data() {
      return {
        cartItems: []
      };
    },
    onLoad(options) {
      // 检查是否是立即购买
      if (options && options.buyNow === 'true') {
        // 从存储中获取立即购买的商品
        const buyNowItems = uni.getStorageSync('buyNowItems') || [];
        if (buyNowItems.length > 0) {
          this.cartItems = buyNowItems;
          // 清空立即购买的数据
          uni.removeStorageSync('buyNowItems');
        }
      } else {
        // 正常加载购物车数据
        this.loadCartItems();
      }
    },
    onShow() {
      // 每次页面显示时重新加载购物车数据
      this.loadCartItems();
    },
    computed: {
      totalPrice() {
        return this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
      }
    },
    methods: {
      loadCartItems() {
        const cartData = uni.getStorageSync('cartItems') || [];
        this.cartItems = cartData;
      },
      increaseQuantity(index) {
        this.cartItems[index].quantity += 1;
        this.saveCartItems();
      },
      decreaseQuantity(index) {
        if (this.cartItems[index].quantity > 1) {
          this.cartItems[index].quantity -= 1;
        } else {
          this.removeFromCart(index);
        }
        this.saveCartItems();
      },
      removeFromCart(index) {
        uni.showModal({
          title: '提示',
          content: '确定要移除该商品吗？',
          success: (res) => {
            if (res.confirm) {
              this.cartItems.splice(index, 1);
              this.saveCartItems();
              uni.showToast({
                title: '已移除商品',
                icon: 'success'
              });
            }
          }
        });
      },
      saveCartItems() {
        uni.setStorageSync('cartItems', this.cartItems);
      },
      checkout() {
        if (this.cartItems.length === 0) {
          uni.showToast({
            title: '购物车为空',
            icon: 'none'
          });
          return;
        }
        
        uni.showLoading({
          title: '正在结算...'
        });
        
        // 模拟结算过程
        setTimeout(() => {
          uni.hideLoading();
          uni.showModal({
            title: '结算成功',
            content: `总计: ¥${this.totalPrice}，感谢您的购买！`,
            showCancel: false,
            success: () => {
              this.clearCart();
            }
          });
        }, 2000);
      },
      clearCart() {
        this.cartItems = [];
        this.saveCartItems();
      },
      goShopping() {
        uni.switchTab({
          url: '/pages/index/index'
        });
      },
      viewDetail(productId) {
        uni.navigateTo({
          url: `/pages/detail/detail?productId=${productId}`
        });
      }
    }
  };
</script>

<style scoped>
  .container {
    padding: 20rpx;
    min-height: 100vh;
    background-color: #f5f5f5;
  }

  .empty-cart {
    text-align: center;
    margin-top: 200rpx;
  }

  .empty-text {
    font-size: 32rpx;
    color: #c69c6d;
    display: block;
    margin-bottom: 40rpx;
  }

  .go-shopping-btn {
    background-color: #c69c6d;
    color: white;
    border: none;
    border-radius: 50rpx;
    padding: 20rpx 40rpx;
    font-size: 28rpx;
  }

  .cart-container {
    background-color: rgba(255, 255, 255, 0.9);
    padding: 20rpx;
    border-radius: 15rpx;
    box-shadow: 0 8rpx 20rpx rgba(0, 0, 0, 0.1);
  }

  .cart-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 30rpx;
    padding: 20rpx;
    border-bottom: 1rpx solid #e0e0e0;
  }

  .product-image {
    width: 120rpx;
    height: 120rpx;
    border-radius: 8rpx;
    object-fit: cover;
    margin-right: 20rpx;
  }

  .product-info {
    flex-grow: 1;
  }

  .product-name {
    font-size: 28rpx;
    color: #333;
    margin-bottom: 10rpx;
    display: block;
  }

  .product-price {
    font-size: 26rpx;
    color: #c69c6d;
    display: block;
    margin-bottom: 10rpx;
  }

  .quantity-controls {
    display: flex;
    align-items: center;
  }

  .quantity-button {
    padding: 10rpx 20rpx;
    background-color: #c69c6d;
    color: white;
    border: none;
    border-radius: 5rpx;
    font-size: 24rpx;
  }

  .quantity-value {
    margin: 0 20rpx;
    font-size: 26rpx;
    color: #333;
  }

  .item-total {
    font-size: 26rpx;
    color: #333;
    margin: 0 20rpx;
  }

  .remove-button {
    padding: 15rpx 25rpx;
    background-color: #dc3545;
    color: white;
    border: none;
    border-radius: 5rpx;
    font-size: 24rpx;
  }

  .total-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 30rpx;
    padding: 20rpx;
    background-color: #ffeedb;
    border-radius: 10rpx;
    box-shadow: 0 4rpx 8rpx rgba(0, 0, 0, 0.1);
  }

  .total-label {
    font-size: 28rpx;
    color: #333;
  }

  .total-price {
    font-size: 32rpx;
    color: #c69c6d;
    font-weight: bold;
  }

  .checkout-button {
    padding: 25rpx 0;
    background-color: #c69c6d;
    color: white;
    border: none;
    border-radius: 50rpx;
    font-size: 32rpx;
    margin-top: 30rpx;
    width: 100%;
  }
</style>