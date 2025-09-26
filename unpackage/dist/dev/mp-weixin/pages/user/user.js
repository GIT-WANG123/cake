"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      isLogin: true,
      isLoggedIn: false,
      username: "",
      password: "",
      email: "",
      phone: "",
      userInfo: {
        username: "",
        email: "",
        phone: "",
        profileImage: "/static/images/profile.png",
        orderCount: 0,
        couponCount: 0,
        collectionCount: 0
      },
      editForm: {
        username: "",
        email: "",
        phone: ""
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
      const user = common_vendor.index.getStorageSync("user");
      if (user) {
        this.isLoggedIn = true;
        this.userInfo = { ...this.userInfo, ...user };
      } else {
        this.isLoggedIn = false;
      }
    },
    handleSubmit() {
      if (!this.username || !this.password) {
        common_vendor.index.showToast({
          title: "请输入完整的信息",
          icon: "none"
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
      const users = common_vendor.index.getStorageSync("users") || [];
      const user = users.find((u) => u.username === this.username && u.password === this.password);
      if (user) {
        common_vendor.index.setStorageSync("user", user);
        common_vendor.index.showToast({
          title: "登录成功",
          icon: "success"
        });
        this.isLoggedIn = true;
        this.userInfo = { ...this.userInfo, ...user };
      } else {
        common_vendor.index.showToast({
          title: "用户名或密码错误",
          icon: "none"
        });
      }
    },
    handleRegister() {
      if (!this.email || !this.phone) {
        common_vendor.index.showToast({
          title: "请填写完整信息",
          icon: "none"
        });
        return;
      }
      const users = common_vendor.index.getStorageSync("users") || [];
      const existingUser = users.find((u) => u.username === this.username);
      if (existingUser) {
        common_vendor.index.showToast({
          title: "用户名已存在",
          icon: "none"
        });
        return;
      }
      const newUser = {
        username: this.username,
        password: this.password,
        email: this.email,
        phone: this.phone,
        profileImage: "/static/images/profile.png",
        registerTime: (/* @__PURE__ */ new Date()).toISOString()
      };
      users.push(newUser);
      common_vendor.index.setStorageSync("users", users);
      common_vendor.index.setStorageSync("user", newUser);
      common_vendor.index.showToast({
        title: "注册成功",
        icon: "success"
      });
      this.isLoggedIn = true;
      this.userInfo = { ...this.userInfo, ...newUser };
    },
    toggleMode() {
      this.isLogin = !this.isLogin;
      this.username = "";
      this.password = "";
      this.email = "";
      this.phone = "";
    },
    logout() {
      common_vendor.index.showModal({
        title: "提示",
        content: "确定要退出登录吗？",
        success: (res) => {
          if (res.confirm) {
            common_vendor.index.removeStorageSync("user");
            common_vendor.index.showToast({
              title: "已退出登录",
              icon: "success"
            });
            this.isLoggedIn = false;
            this.username = "";
            this.password = "";
          }
        }
      });
    },
    changeProfileImage() {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        sourceType: ["album", "camera"],
        success: (res) => {
          const tempFilePaths = res.tempFilePaths;
          if (tempFilePaths.length > 0) {
            this.userInfo.profileImage = tempFilePaths[0];
            const user = common_vendor.index.getStorageSync("user");
            if (user) {
              user.profileImage = this.userInfo.profileImage;
              common_vendor.index.setStorageSync("user", user);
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
      const user = common_vendor.index.getStorageSync("user");
      if (user) {
        const updatedUser = { ...user, ...this.editForm };
        common_vendor.index.setStorageSync("user", updatedUser);
        const users = common_vendor.index.getStorageSync("users") || [];
        const userIndex = users.findIndex((u) => u.username === user.username);
        if (userIndex !== -1) {
          users[userIndex] = updatedUser;
          common_vendor.index.setStorageSync("users", users);
        }
      }
      this.$refs.editPopup.close();
      common_vendor.index.showToast({
        title: "资料更新成功",
        icon: "success"
      });
    },
    cancelEdit() {
      this.$refs.editPopup.close();
    },
    changePassword() {
      common_vendor.index.showModal({
        title: "修改密码",
        content: "功能开发中...",
        showCancel: false
      });
    },
    wechatLogin() {
      common_vendor.index.showToast({
        title: "微信登录功能开发中",
        icon: "none"
      });
    },
    phoneLogin() {
      common_vendor.index.showToast({
        title: "手机号登录功能开发中",
        icon: "none"
      });
    },
    navigateToOrders() {
      common_vendor.index.navigateTo({
        url: "/pages/orders/orders"
      });
    },
    navigateToAddress() {
      common_vendor.index.navigateTo({
        url: "/pages/address/address"
      });
    },
    navigateToCollection() {
      common_vendor.index.navigateTo({
        url: "/pages/collection/collection"
      });
    },
    navigateToCoupons() {
      common_vendor.index.navigateTo({
        url: "/pages/coupons/coupons"
      });
    },
    showFeedback() {
      common_vendor.index.navigateTo({
        url: "/pages/feedback/feedback"
      });
    },
    showAbout() {
      common_vendor.index.showModal({
        title: "关于我们",
        content: "蛋糕商城 v1.0.0\n为您提供最优质的蛋糕体验",
        showCancel: false
      });
    }
  }
};
if (!Array) {
  const _component_uni_popup = common_vendor.resolveComponent("uni-popup");
  _component_uni_popup();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: !$data.isLoggedIn
  }, !$data.isLoggedIn ? common_vendor.e({
    b: common_vendor.t($data.isLogin ? "登录" : "注册"),
    c: $data.username,
    d: common_vendor.o(($event) => $data.username = $event.detail.value),
    e: $data.password,
    f: common_vendor.o(($event) => $data.password = $event.detail.value),
    g: !$data.isLogin
  }, !$data.isLogin ? {
    h: $data.email,
    i: common_vendor.o(($event) => $data.email = $event.detail.value)
  } : {}, {
    j: !$data.isLogin
  }, !$data.isLogin ? {
    k: $data.phone,
    l: common_vendor.o(($event) => $data.phone = $event.detail.value)
  } : {}, {
    m: common_vendor.t($data.isLogin ? "登录" : "注册"),
    n: common_vendor.o((...args) => $options.handleSubmit && $options.handleSubmit(...args)),
    o: $data.isLogin
  }, $data.isLogin ? {
    p: common_vendor.o((...args) => $options.wechatLogin && $options.wechatLogin(...args)),
    q: common_vendor.o((...args) => $options.phoneLogin && $options.phoneLogin(...args))
  } : {}, {
    r: common_vendor.t($data.isLogin ? "还没有账号？去注册" : "已有账号？去登录"),
    s: common_vendor.o((...args) => $options.toggleMode && $options.toggleMode(...args))
  }) : {
    t: $data.userInfo.profileImage,
    v: common_vendor.o((...args) => $options.changeProfileImage && $options.changeProfileImage(...args)),
    w: common_vendor.t($data.userInfo.username),
    x: common_vendor.t($data.userInfo.orderCount || 0),
    y: common_vendor.o((...args) => $options.navigateToOrders && $options.navigateToOrders(...args)),
    z: common_vendor.t($data.userInfo.couponCount || 0),
    A: common_vendor.o((...args) => $options.navigateToCoupons && $options.navigateToCoupons(...args)),
    B: common_vendor.t($data.userInfo.collectionCount || 0),
    C: common_vendor.o((...args) => $options.navigateToCollection && $options.navigateToCollection(...args)),
    D: common_vendor.o((...args) => $options.navigateToOrders && $options.navigateToOrders(...args)),
    E: common_vendor.o((...args) => $options.navigateToAddress && $options.navigateToAddress(...args)),
    F: common_vendor.o((...args) => $options.navigateToCollection && $options.navigateToCollection(...args)),
    G: common_vendor.o((...args) => $options.navigateToCoupons && $options.navigateToCoupons(...args)),
    H: common_vendor.o((...args) => $options.editProfile && $options.editProfile(...args)),
    I: common_vendor.o((...args) => $options.changePassword && $options.changePassword(...args)),
    J: common_vendor.o((...args) => $options.showFeedback && $options.showFeedback(...args)),
    K: common_vendor.o((...args) => $options.showAbout && $options.showAbout(...args)),
    L: common_vendor.o((...args) => $options.logout && $options.logout(...args))
  }, {
    M: $data.editForm.username,
    N: common_vendor.o(($event) => $data.editForm.username = $event.detail.value),
    O: $data.editForm.email,
    P: common_vendor.o(($event) => $data.editForm.email = $event.detail.value),
    Q: $data.editForm.phone,
    R: common_vendor.o(($event) => $data.editForm.phone = $event.detail.value),
    S: common_vendor.o((...args) => $options.cancelEdit && $options.cancelEdit(...args)),
    T: common_vendor.o((...args) => $options.saveProfile && $options.saveProfile(...args)),
    U: common_vendor.sr("editPopup", "0f7520f0-0"),
    V: common_vendor.p({
      type: "center"
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-0f7520f0"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/user/user.js.map
