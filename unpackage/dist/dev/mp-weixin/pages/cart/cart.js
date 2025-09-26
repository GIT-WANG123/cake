"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      cartItems: []
    };
  },
  onLoad(options) {
    if (options && options.buyNow === "true") {
      const buyNowItems = common_vendor.index.getStorageSync("buyNowItems") || [];
      if (buyNowItems.length > 0) {
        this.cartItems = buyNowItems;
        common_vendor.index.removeStorageSync("buyNowItems");
      }
    } else {
      this.loadCartItems();
    }
  },
  onShow() {
    this.loadCartItems();
  },
  computed: {
    totalPrice() {
      return this.cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    }
  },
  methods: {
    loadCartItems() {
      const cartData = common_vendor.index.getStorageSync("cartItems") || [];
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
      common_vendor.index.showModal({
        title: "提示",
        content: "确定要移除该商品吗？",
        success: (res) => {
          if (res.confirm) {
            this.cartItems.splice(index, 1);
            this.saveCartItems();
            common_vendor.index.showToast({
              title: "已移除商品",
              icon: "success"
            });
          }
        }
      });
    },
    saveCartItems() {
      common_vendor.index.setStorageSync("cartItems", this.cartItems);
    },
    checkout() {
      if (this.cartItems.length === 0) {
        common_vendor.index.showToast({
          title: "购物车为空",
          icon: "none"
        });
        return;
      }
      common_vendor.index.showLoading({
        title: "正在结算..."
      });
      setTimeout(() => {
        common_vendor.index.hideLoading();
        common_vendor.index.showModal({
          title: "结算成功",
          content: `总计: ¥${this.totalPrice}，感谢您的购买！`,
          showCancel: false,
          success: () => {
            this.clearCart();
          }
        });
      }, 2e3);
    },
    clearCart() {
      this.cartItems = [];
      this.saveCartItems();
    },
    goShopping() {
      common_vendor.index.switchTab({
        url: "/pages/index/index"
      });
    },
    viewDetail(productId) {
      common_vendor.index.navigateTo({
        url: `/pages/detail/detail?productId=${productId}`
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.cartItems.length === 0
  }, $data.cartItems.length === 0 ? {
    b: common_vendor.o((...args) => $options.goShopping && $options.goShopping(...args))
  } : {
    c: common_vendor.f($data.cartItems, (item, index, i0) => {
      return {
        a: item.image,
        b: common_vendor.o(($event) => $options.viewDetail(item.id), index),
        c: common_vendor.t(item.name),
        d: common_vendor.t(item.price),
        e: common_vendor.o(($event) => $options.decreaseQuantity(index), index),
        f: common_vendor.t(item.quantity),
        g: common_vendor.o(($event) => $options.increaseQuantity(index), index),
        h: common_vendor.t(item.price * item.quantity),
        i: common_vendor.o(($event) => $options.removeFromCart(index), index),
        j: index
      };
    }),
    d: common_vendor.t($options.totalPrice),
    e: common_vendor.o((...args) => $options.checkout && $options.checkout(...args))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-c91e7611"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/cart/cart.js.map
