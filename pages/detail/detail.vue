<template>
  <view class="detail-container" v-if="product">
    <!-- 顶部导航栏 -->
    <view class="topbar">
      <image src="https://static.21cake.com/themes/wap/img/logo.png"></image>
    </view>
    <view class="fill"></view>
    
    <!-- 商品图片轮播 -->
    <view class="swiper-container">
      <swiper class="swiper" circular :indicator-dots="true" :autoplay="false">
        <swiper-item v-for="(img, index) in product.images" :key="index">
          <view class="swiper-item">
            <image :src="img" mode="aspectFill"></image>
          </view>
        </swiper-item>
      </swiper>
    </view>
    
    <!-- 商品基本信息 -->
    <view class="product-info">
      <view class="product-name">{{ product.name }}</view>
      <view class="product-description">{{ product.description }}</view>
      <view class="price-section">
        <text class="price">¥{{ product.price }}</text>
        <text class="size">/{{ product.weight }}g</text>
      </view>
    </view>
    
    <!-- 商品详情 -->
    <view class="product-detail">
      <view class="section-title">商品详情</view>
      <view class="detail-content">
        <text>{{ product.detail }}</text>
      </view>
    </view>
    
    <!-- 底部操作栏 -->
    <view class="action-bar">
      <view class="action-left">
        <view class="action-item" @click="goHome">
          <text>首页</text>
        </view>
        <view class="action-item" @click="goCart">
          <text>购物车</text>
          <view class="cart-badge" v-if="cartCount > 0">{{ cartCount }}</view>
        </view>
      </view>
      <view class="action-right">
        <button class="add-cart-btn" @click="addToCart">加入购物车</button>
        <button class="buy-now-btn" @click="buyNow">立即购买</button>
      </view>
    </view>
  </view>
  <view v-else class="error-page">
    <text>商品不存在或已下架</text>
    <button @click="goHome" class="back-btn">返回首页</button>
  </view>
</template>

<script>
  // 内联模拟数据，与首页保持一致
  const mockGoods = [
    {
      id: 1,
      image: "https://img95.699pic.com/photo/60068/8027.jpg_wh860.jpg",
      name: "皮尔德（H B D）",
      price: 198,
      weight: 454,
      description: "猪年限定版",
      detail: "精选优质原料，口感绵密，甜度适中，是节日庆典的完美选择。",
      images: [
        "https://img95.699pic.com/photo/60068/8027.jpg_wh860.jpg",
        "https://img95.699pic.com/photo/60029/1743.jpg_wh860.jpg"
      ]
    },
    {
      id: 2,
      image: "https://img95.699pic.com/photo/60029/1743.jpg_wh860.jpg",
      name: "巧克力慕斯",
      price: 168,
      weight: 500,
      description: "经典口味",
      detail: "浓郁巧克力风味，丝滑口感，带给您极致享受。",
      images: [
        "https://img95.699pic.com/photo/60029/1743.jpg_wh860.jpg",
        "https://img95.699pic.com/photo/60068/8027.jpg_wh860.jpg"
      ]
    },
    {
      id: 3,
      image: "https://img95.699pic.com/photo/30413/9426.jpg_wh860.jpg",
      name: "水果奶油蛋糕",
      price: 158,
      weight: 480,
      description: "新鲜水果",
      detail: "新鲜水果搭配轻盈奶油，清新不腻，适合各种场合。",
      images: [
        "https://img95.699pic.com/photo/30413/9426.jpg_wh860.jpg",
        "https://img95.699pic.com/photo/60093/8431.jpg_wh860.jpg"
      ]
    },
    {
      id: 4,
      image: "https://img95.699pic.com/photo/60093/8431.jpg_wh860.jpg",
      name: "芝士蛋糕",
      price: 188,
      weight: 460,
      description: "浓郁芝士",
      detail: "浓郁芝士风味，口感细腻，是芝士爱好者的不二之选。",
      images: [
        "https://img95.699pic.com/photo/60093/8431.jpg_wh860.jpg",
        "https://img95.699pic.com/photo/60029/1743.jpg_wh860.jpg"
      ]
    }
  ];
  
  export default {
    data() {
      return {
        product: null,
        cartCount: 0
      }
    },
    onLoad(options) {
      // 安全地获取参数，避免null错误
      const productId = options && options.productId ? parseInt(options.productId) : null;
      
      if (productId) {
        // 从模拟数据中查找商品
        const foundProduct = mockGoods.find(item => item.id === productId);
        if (foundProduct) {
          this.product = foundProduct;
        } else {
          console.error('未找到对应的商品:', productId);
          this.product = null;
        }
      } else {
        console.error('未接收到商品ID参数');
        this.product = null;
      }
      
      // 获取购物车数量
      this.updateCartCount();
    },
    onShow() {
      // 每次页面显示时更新购物车数量
      this.updateCartCount();
    },
    methods: {
      // 更新购物车数量
      updateCartCount() {
        const cartData = uni.getStorageSync('cartItems') || [];
        this.cartCount = cartData.reduce((total, item) => total + (item.quantity || 0), 0);
      },
      
      // 添加到购物车
      addToCart() {
        if (!this.product) {
          uni.showToast({
            title: '商品信息错误',
            icon: 'error'
          });
          return;
        }
        
        let cartItems = uni.getStorageSync('cartItems') || [];
        const existingItem = cartItems.find(item => item.id === this.product.id);
        
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cartItems.push({
            ...this.product,
            quantity: 1
          });
        }
        
        uni.setStorageSync('cartItems', cartItems);
        uni.showToast({
          title: '已添加到购物车',
          icon: 'success'
        });
        
        // 更新购物车数量
        this.updateCartCount();
      },
      
      // 立即购买
      buyNow() {
        if (!this.product) {
          uni.showToast({
            title: '商品信息错误',
            icon: 'error'
          });
          return;
        }
        
        // 直接跳转到结算页面
        let buyNowItems = [{
          ...this.product,
          quantity: 1
        }];
        uni.setStorageSync('buyNowItems', buyNowItems);
        
        uni.navigateTo({
          url: '/pages/cart/cart?buyNow=true'
        });
      },
      
      // 返回首页
      goHome() {
        uni.switchTab({
          url: '/pages/index/index'
        });
      },
      
      // 跳转到购物车
      goCart() {
        uni.navigateTo({
          url: '/pages/cart/cart'
        });
      }
    }
  }
</script>

<style lang="scss" scoped>
  .detail-container {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    background-color: #f5f5f5;
    
    .topbar {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 10000;
      background: #fff;
      height: 96rpx;
      box-shadow: 0px 2px 4px 0px rgba(0,0,0,0.10);
      text-align: center;
      
      image {
        width: 60rpx;
        height: 60rpx;
        margin-top: 18rpx;
      }
    }
    
    .fill {
      width: 100%;
      height: 96rpx;
    }
    
    .swiper-container {
      width: 100%;
      
      .swiper {
        height: 500rpx;
        
        .swiper-item {
          width: 100%;
          height: 100%;
          
          image {
            width: 100%;
            height: 100%;
          }
        }
      }
    }
    
    .product-info {
      background-color: #fff;
      padding: 30rpx;
      margin-bottom: 20rpx;
      
      .product-name {
        font-size: 36rpx;
        font-weight: bold;
        color: #322418;
        margin-bottom: 15rpx;
      }
      
      .product-description {
        font-size: 28rpx;
        color: #666;
        margin-bottom: 20rpx;
      }
      
      .price-section {
        display: flex;
        align-items: baseline;
        
        .price {
          font-size: 40rpx;
          color: #C69C6D;
          font-weight: bold;
          margin-right: 10rpx;
        }
        
        .size {
          font-size: 24rpx;
          color: #b2b2b2;
        }
      }
    }
    
    .product-detail {
      background-color: #fff;
      padding: 30rpx;
      margin-bottom: 120rpx;
      
      .section-title {
        font-size: 32rpx;
        font-weight: bold;
        color: #322418;
        margin-bottom: 20rpx;
        border-left: 6rpx solid #C69C6D;
        padding-left: 15rpx;
      }
      
      .detail-content {
        font-size: 28rpx;
        color: #666;
        line-height: 1.6;
      }
    }
    
    .action-bar {
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      background-color: #fff;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20rpx;
      box-shadow: 0px -2px 10px rgba(0,0,0,0.1);
      z-index: 1000;
      
      .action-left {
        display: flex;
        align-items: center;
        
        .action-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-right: 40rpx;
          position: relative;
          padding: 10rpx 20rpx;
          
          text {
            font-size: 24rpx;
            color: #666;
          }
          
          .cart-badge {
            position: absolute;
            top: -10rpx;
            right: -10rpx;
            background-color: #e74c3c;
            color: #fff;
            border-radius: 50%;
            width: 36rpx;
            height: 36rpx;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20rpx;
          }
        }
      }
      
      .action-right {
        display: flex;
        align-items: center;
        
        button {
          margin-left: 20rpx;
          border-radius: 50rpx;
          font-size: 28rpx;
          padding: 20rpx 40rpx;
        }
        
        .add-cart-btn {
          background-color: #ffb300;
          color: #fff;
          border: none;
        }
        
        .buy-now-btn {
          background-color: #C69C6D;
          color: #fff;
          border: none;
        }
      }
    }
  }
  
  .error-page {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    height: 100vh;
    text-align: center;
    
    text {
      font-size: 32rpx;
      color: #666;
      margin-bottom: 40rpx;
    }
    
    .back-btn {
      background-color: #C69C6D;
      color: white;
      border: none;
      border-radius: 50rpx;
      padding: 20rpx 40rpx;
      font-size: 28rpx;
    }
  }
</style>