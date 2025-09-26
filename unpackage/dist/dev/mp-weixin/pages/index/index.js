"use strict";
const common_vendor = require("../../common/vendor.js");
const mockBanners = [
  "https://img95.699pic.com/photo/50021/5751.jpg_wh860.jpg",
  "https://img95.699pic.com/photo/60065/1774.jpg_wh860.jpg",
  "https://img95.699pic.com/photo/60066/7110.jpg_wh860.jpg"
];
const mockIcons = [
  { id: 1, url: "/static/img/bread.png", name: "面包" },
  { id: 2, url: "/static/img/tea.png", name: "下午茶" },
  { id: 3, url: "/static/img/cake2.png", name: "蛋糕" },
  { id: 4, url: "/static/img/cake1.png", name: "品牌专区" }
];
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
      banners: mockBanners,
      icons: mockIcons,
      goods: mockGoods
    };
  },
  onShow() {
    common_vendor.index.showTabBar();
  },
  methods: {
    toDetail(productId) {
      common_vendor.index.navigateTo({
        url: `/pages/detail/detail?productId=${productId}`
      });
    },
    addToCart(item) {
      try {
        let cartItems = common_vendor.index.getStorageSync("cartItems") || [];
        if (!Array.isArray(cartItems)) {
          common_vendor.index.__f__("warn", "at pages/index/index.vue:149", "cartItems 不是数组，正在重置为空数组");
          cartItems = [];
        }
        const existingItem = cartItems.find((cartItem) => cartItem.id === item.id);
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cartItems.push({
            ...item,
            quantity: 1
          });
        }
        common_vendor.index.setStorageSync("cartItems", cartItems);
        common_vendor.index.showToast({
          title: "已添加到购物车",
          icon: "success"
        });
      } catch (error) {
        common_vendor.index.__f__("error", "at pages/index/index.vue:170", "添加购物车出错:", error);
        common_vendor.index.setStorageSync("cartItems", [{
          ...item,
          quantity: 1
        }]);
        common_vendor.index.showToast({
          title: "已添加到购物车",
          icon: "success"
        });
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.banners, (banner, index, i0) => {
      return {
        a: banner,
        b: index
      };
    }),
    b: common_vendor.f($data.icons, (icon, index, i0) => {
      return {
        a: icon.url,
        b: common_vendor.t(icon.name),
        c: index
      };
    }),
    c: common_vendor.f($data.goods, (item, index, i0) => {
      return {
        a: item.image,
        b: common_vendor.o(($event) => $options.addToCart(item), index),
        c: common_vendor.t(item.name),
        d: common_vendor.t(item.price),
        e: common_vendor.t(item.weight),
        f: common_vendor.t(item.description),
        g: index,
        h: common_vendor.o(($event) => $options.toDetail(item.id), index)
      };
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-1cf27b2a"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
