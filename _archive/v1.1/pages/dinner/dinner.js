// pages/adress/mymap.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    markers:[
      {
        id:14,
        longitude:102.468276,
        latitude:24.914808,
        title:"云南人家",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:15,
        longitude:102.479313,
        latitude:24.938666,
        title:"螳川印象  推荐：木浆子牛肉",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:16,
        longitude:102.43214,
        latitude:24.877175,
        title:"陶巴园毛驴馆  推荐：洋芋、豆腐、小炒、红烧、凉片",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:21,
        longitude:101.55187,
        latitude:25.033133,
        title:"源质原味 ",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:22,
        longitude:101.492178,
        latitude:24.944683,
        title:"老字号香客园野生菌火锅 ",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:23,
        longitude:102.589515,
        latitude:24.634278,
        title:"金石锅野生菌:野生菌火锅、见手青盖牛肝菌炒饭 ",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:24,
        longitude:102.300833,
        latitude:25.141174,
        title:"丽梅小吃：糊辣鱼、炸洋芋 ",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:25,
        longitude:102.411111,
        latitude:25.531054,
        title:"泰和园：小乳猪肉（煮）、凉拌猪杂 ",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:27,
        longitude:102.69668,
        latitude:25.045138,
        title:"文惠小吃 ",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:28,
        longitude:102.705163,
        latitude:25.073061,
        title:"张大妈饭店 ",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:29,
        longitude:102.756838,
        latitude:25.024255,
        title:"芒市傣味酒庄(金马路店) ",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:31,
        longitude:102.649227,
        latitude:25.039233,
        title:"觉正净素食(西山小院)",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:32,
        longitude:102.667392,
        latitude:25.002468,
        title:"德宏傣味(郑家河店)",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:33,
        longitude:102.718451,
        latitude:25.039716,
        title:"云南震庄迎宾馆：过桥米线",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:35,
        longitude:102.742649,
        latitude:25.068359,
        title:"煤机厂·钱大妈食堂（总店）",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:37,
        longitude:102.557633,
        latitude:24.360966,
        title:"鸿源饭店(玉湖路店)",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:39,
        longitude:102.614445,
        latitude:24.781704,
        Title:"伊佳园-昆明牛汤锅：红烧牛尾巴",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:40,
        longitude:102.73859,
        latitude:25.07989,
        title:"馨香烤屋(北辰店)：西餐",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
    ],

    //自定义标记点数组
//纬度
latitude:'',
//经度
longitude:'',
},
onLoad: function() { 
var that = this; 
//  获取当前定位的经纬度信息
wx.showLoading({
title:"定位中",
mask:true
}),
wx.getLocation({
type: 'gcj02',
altitude:true,//高精度定位
//定位成功，更新定位结果
success: function (res) {
var latitudee = res.latitude
var longitudee = res.longitude
that.setData({
 longitude:parseFloat(longitudee),
 latitude: parseFloat(latitudee),
})
},
//定位失败回调
fail:function(){
wx.showToast({
 title:"定位失败",
 icon:"none"
})
},
complete:function(){
//隐藏定位中信息进度
wx.hideLoading()
}
})
}
})