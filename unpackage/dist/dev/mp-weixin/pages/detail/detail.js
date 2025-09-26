"use strict";
const common_vendor = require("../../common/vendor.js");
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
const _sfc_main = {
  data() {
    return {
      product: null,
      cartCount: 0
    };
  },
  onLoad(options) {
    const productId = options && options.productId ? parseInt(options.productId) : null;
    if (productId) {
      const foundProduct = mockGoods.find((item) => item.id === productId);
      if (foundProduct) {
        this.product = foundProduct;
      } else {
        common_vendor.index.__f__("error", "at pages/detail/detail.vue:135", "未找到对应的商品:", productId);
        this.product = null;
      }
    } else {
      common_vendor.index.__f__("error", "at pages/detail/detail.vue:139", "未接收到商品ID参数");
      this.product = null;
    }
    this.updateCartCount();
  },
  onShow() {
    this.updateCartCount();
  },
  methods: {
    // 更新购物车数量
    updateCartCount() {
      const cartData = common_vendor.index.getStorageSync("cartItems") || [];
      this.cartCount = cartData.reduce((total, item) => total + (item.quantity || 0), 0);
    },
    // 添加到购物车
    addToCart() {
      if (!this.product) {
        common_vendor.index.showToast({
          title: "商品信息错误",
          icon: "error"
        });
        return;
      }
      let cartItems = common_vendor.index.getStorageSync("cartItems") || [];
      const existingItem = cartItems.find((item) => item.id === this.product.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cartItems.push({
          ...this.product,
          quantity: 1
        });
      }
      common_vendor.index.setStorageSync("cartItems", cartItems);
      common_vendor.index.showToast({
        title: "已添加到购物车",
        icon: "success"
      });
      this.updateCartCount();
    },
    // 立即购买
    buyNow() {
      if (!this.product) {
        common_vendor.index.showToast({
          title: "商品信息错误",
          icon: "error"
        });
        return;
      }
      let buyNowItems = [{
        ...this.product,
        quantity: 1
      }];
      common_vendor.index.setStorageSync("buyNowItems", buyNowItems);
      common_vendor.index.navigateTo({
        url: "/pages/cart/cart?buyNow=true"
      });
    },
    // 返回首页
    goHome() {
      common_vendor.index.switchTab({
        url: "/pages/index/index"
      });
    },
    // 跳转到购物车
    goCart() {
      common_vendor.index.navigateTo({
        url: "/pages/cart/cart"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.product
  }, $data.product ? common_vendor.e({
    b: common_vendor.f($data.product.images, (img, index, i0) => {
      return {
        a: img,
        b: index
      };
    }),
    c: common_vendor.t($data.product.name),
    d: common_vendor.t($data.product.description),
    e: common_vendor.t($data.product.price),
    f: common_vendor.t($data.product.weight),
    g: common_vendor.t($data.product.detail),
    h: common_vendor.o((...args) => $options.goHome && $options.goHome(...args)),
    i: $data.cartCount > 0
  }, $data.cartCount > 0 ? {
    j: common_vendor.t($data.cartCount)
  } : {}, {
    k: common_vendor.o((...args) => $options.goCart && $options.goCart(...args)),
    l: common_vendor.o((...args) => $options.addToCart && $options.addToCart(...args)),
    m: common_vendor.o((...args) => $options.buyNow && $options.buyNow(...args))
  }) : {
    n: common_vendor.o((...args) => $options.goHome && $options.goHome(...args))
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-eca06f3c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/detail/detail.js.map
