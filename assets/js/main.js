(function ($) {
	"use strict";

	// menu
	$(".siteBar-btn").click(function (event) {
		event.preventDefault();
		$(this).toggleClass("active");
		$(".mobile-menu").toggleClass("siteBar");
	});

	// owlCarousel
	// $(".work__slider").owlCarousel({
	// 	loop: true,
	// 	margin: 30,
	// 	items: 6,
	// 	navText: ['<i><img src="assets/img/icons/owl-left.svg" alt=""></i>', '<i><img src="assets/img/icons/owl-right.svg" alt=""></i>'],
	// 	nav: true,
	// 	dots: false,
	// 	responsive: {
	// 		0: {
	// 			items: 1,
	// 		},
	// 		767: {
	// 			items: 2,
	// 		},
	// 		992: {
	// 			items: 3,
	// 		},
	// 	},
	// });
	var owl = $(".work__slider");

	function checkWidth() {
		if ($(window).width() < 768) {
			owl.trigger("destroy.owl.carousel");
			owl.addClass("off"); // optional class if you want styling
		} else {
			if (!owl.hasClass("owl-loaded")) {
				owl.owlCarousel({
					loop: true,
					margin: 30,
					items: 6,
					navText: ['<i><img src="assets/img/icons/owl-left.svg" alt=""></i>', '<i><img src="assets/img/icons/owl-right.svg" alt=""></i>'],
					nav: true,
					dots: false,
					responsive: {
						0: {
							items: 1,
						},
						767: {
							items: 2,
						},
						992: {
							items: 3,
						},
					},
				});
			}
		}
	}

	checkWidth();
	$(window).resize(checkWidth);

	// owlCarousel
	$(".feedback__slider").owlCarousel({
		loop: true,
		margin: 24,
		items: 1,
		navText: ['<i><img src="assets/img/icons/owl-left.svg" alt=""></i>', '<i><img src="assets/img/icons/owl-right.svg" alt=""></i>'],
		nav: true,
		dots: false,
		responsive: {
			0: {
				items: 1,
			},
			767: {
				items: 1.5,
			},
			992: {
				items: 2.5,
			},
		},
	});

	// page Animation
	AOS.init({
	  mirror: true,
	  duration: 1500,
	  initClassName: 'aos-init',
	  once: true,
	});

	// data-aos="fade-up"
	// data-aos-delay="300"
})(jQuery);
