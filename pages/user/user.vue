<template>
  <view class="container">
    <!-- 未登录状态 -->
    <view v-if="!isLoggedIn" class="form-container">
      <text class="title">{{ isLogin ? '登录' : '注册' }}</text>
      
      <view class="input-group">
        <input v-model="username" type="text" placeholder="用户名" class="input-field" />
        <input v-model="password" type="password" placeholder="密码" class="input-field" />
        <input v-if="!isLogin" v-model="email" type="text" placeholder="邮箱" class="input-field" />
        <input v-if="!isLogin" v-model="phone" type="text" placeholder="手机号" class="input-field" />
      </view>
      
      <button @click="handleSubmit" class="submit-button">{{ isLogin ? '登录' : '注册' }}</button>
      
      <view class="quick-login" v-if="isLogin">
        <text class="quick-title">快速登录</text>
        <view class="quick-buttons">
          <button class="quick-btn wechat" @click="wechatLogin">微信</button>
          <button class="quick-btn phone" @click="phoneLogin">手机号</button>
        </view>
      </view>
      
      <text class="toggle-text" @click="toggleMode">
        {{ isLogin ? '还没有账号？去注册' : '已有账号？去登录' }}
      </text>
    </view>

    <!-- 已登录状态 -->
    <view v-else class="user-container">
      <!-- 用户信息头部 -->
      <view class="profile-header">
        <view class="avatar-section">
          <image :src="userInfo.profileImage" class="profile-image" @click="changeProfileImage"></image>
          <text class="edit-avatar">点击修改头像</text>
        </view>
        <text class="welcome-text">欢迎回来，{{ userInfo.username }}！</text>
        <text class="member-level">黄金会员</text>
      </view>

      <!-- 用户数据统计 -->
      <view class="stats-container">
        <view class="stat-item" @click="navigateToOrders">
          <text class="stat-number">{{ userInfo.orderCount || 0 }}</text>
          <text class="stat-label">我的订单</text>
        </view>
        <view class="stat-item" @click="navigateToCoupons">
          <text class="stat-number">{{ userInfo.couponCount || 0 }}</text>
          <text class="stat-label">优惠券</text>
        </view>
        <view class="stat-item" @click="navigateToCollection">
          <text class="stat-number">{{ userInfo.collectionCount || 0 }}</text>
          <text class="stat-label">我的收藏</text>
        </view>
      </view>

      <!-- 功能菜单 -->
      <view class="menu-container">
        <view class="menu-title">账户管理</view>
        <view class="menu-list">
          <view class="menu-item" @click="navigateToOrders">
            <text class="icon">📦</text>
            <text class="menu-text">我的订单</text>
            <text class="arrow">></text>
          </view>
          <view class="menu-item" @click="navigateToAddress">
            <text class="icon">📍</text>
            <text class="menu-text">地址管理</text>
            <text class="arrow">></text>
          </view>
          <view class="menu-item" @click="navigateToCollection">
            <text class="icon">❤️</text>
            <text class="menu-text">我的收藏</text>
            <text class="arrow">></text>
          </view>
          <view class="menu-item" @click="navigateToCoupons">
            <text class="icon">🎫</text>
            <text class="menu-text">优惠券</text>
            <text class="arrow">></text>
          </view>
        </view>

        <view class="menu-title">设置</view>
        <view class="menu-list">
          <view class="menu-item" @click="editProfile">
            <text class="icon">👤</text>
            <text class="menu-text">编辑资料</text>
            <text class="arrow">></text>
          </view>
          <view class="menu-item" @click="changePassword">
            <text class="icon">🔒</text>
            <text class="menu-text">修改密码</text>
            <text class="arrow">></text>
          </view>
          <view class="menu-item" @click="showFeedback">
            <text class="icon">💬</text>
            <text class="menu-text">意见反馈</text>
            <text class="arrow">></text>
          </view>
          <view class="menu-item" @click="showAbout">
            <text class="icon">ℹ️</text>
            <text class="menu-text">关于我们</text>
            <text class="arrow">></text>
          </view>
        </view>
      </view>

      <button @click="logout" class="logout-button">退出登录</button>
    </view>

    <!-- 编辑资料弹窗 -->
    <uni-popup ref="editPopup" type="center">
      <view class="popup-content">
        <text class="popup-title">编辑资料</text>
        <input v-model="editForm.username" placeholder="用户名" class="popup-input" />
        <input v-model="editForm.email" placeholder="邮箱" class="popup-input" />
        <input v-model="editForm.phone" placeholder="手机号" class="popup-input" />
        <view class="popup-buttons">
          <button @click="cancelEdit" class="popup-btn cancel">取消</button>
          <button @click="saveProfile" class="popup-btn confirm">保存</button>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script>
export default {
  data() {
    return {
      isLogin: true,
      isLoggedIn: false,
      username: '',
      password: '',
      email: '',
      phone: '',
      userInfo: {
        username: '',
        email: '',
        phone: '',
        profileImage: '/static/images/profile.png',
        orderCount: 0,
        couponCount: 0,
        collectionCount: 0
      },
      editForm: {
        username: '',
        email: '',
        phone: ''
      }
    };
  },
  onLoad() {
    this.checkLoginStatus();
  },
  onShow() {
    this.checkLoginStatus();
  },
  methods: {
    checkLoginStatus() {
      const user = uni.getStorageSync('user');
      if (user) {
        this.isLoggedIn = true;
        this.userInfo = { ...this.userInfo, ...user };
      } else {
        this.isLoggedIn = false;
      }
    },
    
    handleSubmit() {
      if (!this.username || !this.password) {
        uni.showToast({
          title: '请输入完整的信息',
          icon: 'none'
        });
        return;
      }

      if (this.isLogin) {
        this.handleLogin();
      } else {
        this.handleRegister();
      }
    },
    
    handleLogin() {
      const users = uni.getStorageSync('users') || [];
      const user = users.find(u => u.username === this.username && u.password === this.password);
      
      if (user) {
        uni.setStorageSync('user', user);
        uni.showToast({
          title: '登录成功',
          icon: 'success'
        });
        this.isLoggedIn = true;
        this.userInfo = { ...this.userInfo, ...user };
      } else {
        uni.showToast({
          title: '用户名或密码错误',
          icon: 'none'
        });
      }
    },
    
    handleRegister() {
      if (!this.email || !this.phone) {
        uni.showToast({
          title: '请填写完整信息',
          icon: 'none'
        });
        return;
      }
      
      const users = uni.getStorageSync('users') || [];
      const existingUser = users.find(u => u.username === this.username);
      
      if (existingUser) {
        uni.showToast({
          title: '用户名已存在',
          icon: 'none'
        });
        return;
      }
      
      const newUser = {
        username: this.username,
        password: this.password,
        email: this.email,
        phone: this.phone,
        profileImage: '/static/images/profile.png',
        registerTime: new Date().toISOString()
      };
      
      users.push(newUser);
      uni.setStorageSync('users', users);
      uni.setStorageSync('user', newUser);
      
      uni.showToast({
        title: '注册成功',
        icon: 'success'
      });
      
      this.isLoggedIn = true;
      this.userInfo = { ...this.userInfo, ...newUser };
    },
    
    toggleMode() {
      this.isLogin = !this.isLogin;
      this.username = '';
      this.password = '';
      this.email = '';
      this.phone = '';
    },
    
    logout() {
      uni.showModal({
        title: '提示',
        content: '确定要退出登录吗？',
        success: (res) => {
          if (res.confirm) {
            uni.removeStorageSync('user');
            uni.showToast({
              title: '已退出登录',
              icon: 'success'
            });
            this.isLoggedIn = false;
            this.username = '';
            this.password = '';
          }
        }
      });
    },
    
    changeProfileImage() {
      uni.chooseImage({
        count: 1,
        sizeType: ['compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          const tempFilePaths = res.tempFilePaths;
          if (tempFilePaths.length > 0) {
            this.userInfo.profileImage = tempFilePaths[0];
            const user = uni.getStorageSync('user');
            if (user) {
              user.profileImage = this.userInfo.profileImage;
              uni.setStorageSync('user', user);
            }
          }
        }
      });
    },
    
    editProfile() {
      this.editForm = { ...this.userInfo };
      this.$refs.editPopup.open();
    },
    
    saveProfile() {
      this.userInfo = { ...this.userInfo, ...this.editForm };
      const user = uni.getStorageSync('user');
      if (user) {
        const updatedUser = { ...user, ...this.editForm };
        uni.setStorageSync('user', updatedUser);
        
        // 更新用户列表中的信息
        const users = uni.getStorageSync('users') || [];
        const userIndex = users.findIndex(u => u.username === user.username);
        if (userIndex !== -1) {
          users[userIndex] = updatedUser;
          uni.setStorageSync('users', users);
        }
      }
      
      this.$refs.editPopup.close();
      uni.showToast({
        title: '资料更新成功',
        icon: 'success'
      });
    },
    
    cancelEdit() {
      this.$refs.editPopup.close();
    },
    
    changePassword() {
      uni.showModal({
        title: '修改密码',
        content: '功能开发中...',
        showCancel: false
      });
    },
    
    wechatLogin() {
      uni.showToast({
        title: '微信登录功能开发中',
        icon: 'none'
      });
    },
    
    phoneLogin() {
      uni.showToast({
        title: '手机号登录功能开发中',
        icon: 'none'
      });
    },
    
    navigateToOrders() {
      uni.navigateTo({
        url: '/pages/orders/orders'
      });
    },
    
    navigateToAddress() {
      uni.navigateTo({
        url: '/pages/address/address'
      });
    },
    
    navigateToCollection() {
      uni.navigateTo({
        url: '/pages/collection/collection'
      });
    },
    
    navigateToCoupons() {
      uni.navigateTo({
        url: '/pages/coupons/coupons'
      });
    },
    
    showFeedback() {
      uni.navigateTo({
        url: '/pages/feedback/feedback'
      });
    },
    
    showAbout() {
      uni.showModal({
        title: '关于我们',
        content: '蛋糕商城 v1.0.0\n为您提供最优质的蛋糕体验',
        showCancel: false
      });
    }
  }
};
</script>

<style scoped>
.container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5deb3 0%, #ffe4b5 100%);
  padding: 20rpx;
}

/* 表单样式 */
.form-container {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20rpx;
  padding: 60rpx 40rpx;
  margin-top: 100rpx;
  box-shadow: 0 10rpx 30rpx rgba(0, 0, 0, 0.1);
}

.title {
  font-size: 48rpx;
  font-weight: bold;
  color: #c69c6d;
  text-align: center;
  margin-bottom: 60rpx;
  display: block;
}

.input-group {
  margin-bottom: 40rpx;
}

.input-field {
  width: 100%;
  height: 100rpx;
  padding: 0 30rpx;
  margin-bottom: 30rpx;
  border: 2rpx solid #e8d6b9;
  border-radius: 50rpx;
  font-size: 32rpx;
  background: #fff;
  transition: all 0.3s;
}

.input-field:focus {
  border-color: #c69c6d;
  transform: translateY(-2rpx);
}

.submit-button {
  width: 100%;
  height: 100rpx;
  background: linear-gradient(45deg, #c69c6d, #d4ac7d);
  color: white;
  border: none;
  border-radius: 50rpx;
  font-size: 36rpx;
  font-weight: bold;
  margin-bottom: 40rpx;
  transition: all 0.3s;
}

.submit-button:hover {
  transform: translateY(-2rpx);
  box-shadow: 0 10rpx 20rpx rgba(198, 156, 109, 0.3);
}

/* 快速登录 */
.quick-login {
  margin: 40rpx 0;
}

.quick-title {
  display: block;
  text-align: center;
  color: #999;
  font-size: 28rpx;
  margin-bottom: 30rpx;
}

.quick-buttons {
  display: flex;
  justify-content: space-around;
}

.quick-btn {
  width: 45%;
  height: 80rpx;
  border: 2rpx solid #e8d6b9;
  border-radius: 40rpx;
  background: white;
  font-size: 28rpx;
}

.quick-btn.wechat {
  color: #09bb07;
}

.quick-btn.phone {
  color: #007aff;
}

.toggle-text {
  display: block;
  text-align: center;
  color: #c69c6d;
  font-size: 28rpx;
  margin-top: 40rpx;
}

/* 用户信息样式 */
.user-container {
  padding-bottom: 40rpx;
}

.profile-header {
  background: linear-gradient(135deg, #c69c6d 0%, #d4ac7d 100%);
  padding: 60rpx 40rpx;
  border-radius: 20rpx;
  margin-bottom: 30rpx;
  text-align: center;
  color: white;
}

.avatar-section {
  margin-bottom: 30rpx;
}

.profile-image {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  border: 4rpx solid white;
  margin-bottom: 20rpx;
}

.edit-avatar {
  font-size: 24rpx;
  opacity: 0.8;
}

.welcome-text {
  font-size: 36rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
  display: block;
}

.member-level {
  font-size: 24rpx;
  opacity: 0.9;
}

/* 数据统计 */
.stats-container {
  display: flex;
  background: white;
  border-radius: 20rpx;
  padding: 40rpx;
  margin-bottom: 30rpx;
  justify-content: space-around;
}

.stat-item {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 36rpx;
  font-weight: bold;
  color: #c69c6d;
}

.stat-label {
  display: block;
  font-size: 24rpx;
  color: #666;
  margin-top: 10rpx;
}

/* 菜单样式 */
.menu-container {
  background: white;
  border-radius: 20rpx;
  margin-bottom: 40rpx;
}

.menu-title {
  font-size: 32rpx;
  font-weight: bold;
  padding: 30rpx 40rpx 20rpx;
  color: #333;
}

.menu-list {
  border-top: 2rpx solid #f5f5f5;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 30rpx 40rpx;
  border-bottom: 2rpx solid #f5f5f5;
}

.menu-item:active {
  background: #f9f9f9;
}

.icon {
  font-size: 36rpx;
  margin-right: 30rpx;
}

.menu-text {
  flex: 1;
  font-size: 32rpx;
  color: #333;
}

.arrow {
  color: #999;
  font-size: 28rpx;
}

.logout-button {
  width: 100%;
  height: 100rpx;
  background: #fff;
  color: #ff4444;
  border: 2rpx solid #ffdddd;
  border-radius: 50rpx;
  font-size: 36rpx;
  font-weight: bold;
}

/* 弹窗样式 */
.popup-content {
  background: white;
  padding: 60rpx 40rpx;
  border-radius: 20rpx;
  width: 600rpx;
}

.popup-title {
  font-size: 36rpx;
  font-weight: bold;
  text-align: center;
  margin-bottom: 40rpx;
  display: block;
  color: #c69c6d;
}

.popup-input {
  width: 100%;
  height: 80rpx;
  padding: 0 30rpx;
  margin-bottom: 30rpx;
  border: 2rpx solid #e8d6b9;
  border-radius: 40rpx;
  font-size: 28rpx;
}

.popup-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 40rpx;
}

.popup-btn {
  width: 48%;
  height: 80rpx;
  border-radius: 40rpx;
  font-size: 28rpx;
}

.popup-btn.cancel {
  background: #f5f5f5;
  color: #666;
}

.popup-btn.confirm {
  background: #c69c6d;
  color: white;
}
</style>