$(document).ready(function () {
  // slider library
    $(".Brands-slider").slick({
        // how many slides that show
        slidesToShow: 3,

        // how many of slides to scroll
        slidesToScroll: 3,
        // auto play to scroll
        autoplay: true,

        centerMode: false,
        // transition
        autoplaySpeed: 3000,
        // under dots
        dots: true,
        // display arrows
        arrows: true,

        // setting for many of screen
        responsive: [
            {
                // نقطة التوقف الأولى: الشاشات التي عرضها 1024 بكسل أو أقل
                breakpoint: 1024,
                settings: {
                    slidesToShow: 3, // عند هذا الحجم، اعرض 3 بطاقات
                    slidesToScroll: 3,
                    infinite: true,
                    dots: true,
                },
            },
            {
                // نقطة التوقف الثانية: الشاشات التي عرضها 600 بكسل أو أقل
                breakpoint: 600,
                settings: {
                    slidesToShow: 2, // عند هذا الحجم، اعرض بطاقتين
                    slidesToScroll: 2,
                },
            },
            {
                // نقطة التوقف الثالثة: الشاشات الصغيرة (الجوالات) التي عرضها 480 بكسل أو أقل
                breakpoint: 480,
                settings: {
                    slidesToShow: 1, // عند هذا الحجم، اعرض بطاقة واحدة
                    slidesToScroll: 1,
                },
            },
            // يمكنك إضافة المزيد من نقاط التوقف هنا
        ],
    });
  // events
  // active to navbar in mobile screen
  $(".fa-bars").on("click", function () {
    $(this).addClass("none")
    $(".navbar").addClass("active")
  });

  // none active to navbar in mobile screen
  $(".fa-arrow-right-long").on("click", function () {
    $(".navbar").removeClass("active");
    $(".fa-bars").removeClass("none");
  });

  // 
  // active for filter brands
  $(".filter ul li").on("click", function () {
    $(".filter ul ").find("li").removeClass("active");
    $(this).addClass("active")
  });
  
  // active for slider dots
  $(".slick-dots li button").on("click", function () {
      $(".slick-dots li").find("button").removeClass("active");
      $(this).addClass("active");
  });
  // 
});
