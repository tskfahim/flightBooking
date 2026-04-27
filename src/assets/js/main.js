'use strict';
(function ($) {
    const config = {
        init() {
            this.navbarCollapse();
            this.scrollToTop();
            this.fixedHeader();
            this.backgroundImage();
            this.activeMenuClass($("ul.sidebar-menu-list"));
            this.togglePassword();
            this.activeSelect2();
            this.activeRangeSlider();
            this.testimonialSlider();
            this.activeOdometer();
            this.sectionSubheadingBg();

            //! Project Owner Preference
            this.hideNavbar();
            this.sidebarDropdown();
            this.userDropdown();
            this.sidebarOverlay();
            this.searchFormBanner();

        },

        navbarCollapse() {
            function hideNavbarCollapse() {
                new bootstrap.Collapse($('.navbar-collapse')[0]).hide();
                $('.navbar-collapse').trigger('hide.bs.collapse');
            }

            $('.navbar-collapse').on({
                'show.bs.collapse': function () {
                    $('body').addClass('scroll-hide');
                    $('.body-overlay').addClass('show').on('click', hideNavbarCollapse);
                },
                'hide.bs.collapse': function () {
                    $('body').removeClass('scroll-hide');
                    $('.body-overlay').removeClass('show').unbind('click', hideNavbarCollapse);
                },
            });

        },

        fixedHeader() {
            $(window).on("scroll", function () {
                if ($(window).scrollTop() >= 300) {
                    $(".header").addClass("fixed-header");
                } else {
                    $(".header").removeClass("fixed-header");
                }
            });
        },

        scrollToTop() {
            const btn = $(".scroll-top");
            $(window).on("scroll", function () {
                if ($(window).scrollTop() >= 300) {
                    btn.addClass("show");
                } else {
                    btn.removeClass("show");
                }
            });

            btn.on("click", function (e) {
                e.preventDefault();
                $("html, body").animate({ scrollTop: 0 }, "300");
            });
        },

        backgroundImage() {
            $(".bg-img").css("background-image", function () {
                return `url(${$(this).data("background-image")})`;
            });

        },
        activeMenuClass(selector) {
            if (!$(selector).length) return;

            let fileName = window.location.pathname.split("/").reverse()[0];
            selector.find("li").each(function () {
                let anchor = $(this).find("a");
                if ($(anchor).attr("href") == fileName) {
                    $(this).addClass("active");
                }
            });
            // if any li has active element add class
            selector.children("li").each(function () {
                if ($(this).find(".active").length) {
                    $(this).addClass("active");
                }
            });
            // if no file name return
            if ("" == fileName) {
                selector.find("li").eq(0).addClass("active");
            }
        },
        togglePassword() {
            $(".toggle-password").on("click", function () {
                $(this).toggleClass("fa-eye");
                var input = $($(this).attr("id"));
                if (input.attr("type") == "password") {
                    input.attr("type", "text");
                } else {
                    input.attr("type", "password");
                }
            });
        },

        activeSelect2() {
            $(".form--select2").each((index, select) => {
                $(select)
                    .wrap('<div class="custom--select2"></div>')
                    .select2({
                        dropdownParent: $(select).closest(".custom--select2"),
                    });
            });

            $(".select2-tag").each((index, select) => {
                $(select)
                    .wrap('<div class="custom--select2"></div>')
                    .select2({
                        dropdownParent: $(select).closest(".custom--select2"),
                    });
            });
        },

        activeRangeSlider() {
            if ($('input[type="range"]').length) {
                $('input[type="range"]').each(function () {
                    $(this).rangeslider({
                        polyfill: false,

                        onSlide: function (position, value) {
                            $(this.$element)
                                .siblings(".price-value")
                                .find(".text")
                                .text(value);
                            $(this.$element).siblings('[type="hidden"]').val(value);
                            $("#earning-amount").text(value * 20 * 30);
                        },
                    });
                });
            }

            // Update earning amount when range slider changes
            $('input[type="range"]').on("change", calculateEarning);

            function calculateEarning() {
                const sellPrice = $('input[name="sell-price"]').val();
                const dailySales = $('input[name="daily-sales"]').val();
                const earningAmount = sellPrice * dailySales * 30;
                $("#earning-amount").text(earningAmount);
            }
        },

        testimonialSlider() {
            const sliderConfig = {
                slidesToScroll: 1,
                autoplay: false,
                autoplaySpeed: 2000,
                speed: 1500,
                dots: true,
                pauseOnHover: true,
                arrows: false,
                prevArrow:
                    '<button type="button" class="slick-prev"><i class="fa-solid fa-chevron-left"></i></button>',
                nextArrow:
                    '<button type="button" class="slick-next"><i class="fa-solid fa-chevron-right"></i></button>',
            };
            $('.testimonial-slider').slick({
                ...sliderConfig,
                slidesToShow: 3,
                dots: true,
                speed: 500,

                responsive: [
                    {
                        breakpoint: 991,
                        settings: {
                            slidesToShow: 2,
                        },
                    },
                    {
                        breakpoint: 576,
                        settings: {
                            slidesToShow: 1,
                        },
                    },
                ],
            });
        },

        activeOdometer() {
            $(".counterup-item").each(function () {
                $(this).isInViewport(function (status) {
                    if (status === "entered") {
                        for (
                            var i = 0;
                            i < document.querySelectorAll(".odometer").length;
                            i++
                        ) {
                            var el = document.querySelectorAll(".odometer")[i];
                            el.innerHTML = el.getAttribute("data-odometer-final");
                        }
                    }
                });
            });
        },

        hideNavbar() {
            $('.sidebar-menu__close, .sidebar-overlay').on('click', function () {
                $('.sidebar-menu').removeClass('show-sidebar');
                $('.sidebar-overlay').removeClass('show');
            });
        },

        sidebarDropdown() {
            $('.has-dropdown > a').click(function () {
                $('.sidebar-submenu').slideUp(200);
                if ($(this).parent().hasClass('active')) {
                    $('.has-dropdown').removeClass('active');
                    $(this).parent().removeClass('active');
                } else {
                    $('.has-dropdown').removeClass('active');
                    $(this).next('.sidebar-submenu').slideDown(200);
                    $(this).parent().addClass('active');
                }
            });
        },
        userDropdown() {
            $('.user-info__button').on('click', function () {
                $('.user-info-dropdown').toggleClass('show');
            });
            $('.user-info__button').attr('tabindex', -1).focus();

            $('.user-info__button').on('focusout', function () {
                $('.user-info-dropdown').removeClass('show');
            });

        },
        sidebarOverlay() {
            $('.navigation-bar').on('click', function () {
                $('.sidebar-menu').addClass('show-sidebar');
                $('.sidebar-overlay').addClass('show');
            });
        },
        sectionSubheadingBg() {
            $("[data-bg*='#']").each(function () {
                const bg = $(this).data('bg');
                if (bg) {
                    $(this).css('--data-bg', bg);
                }
            });

        },
        searchFormBanner() { 
            const cardSelector = ".flight-search-card";
            if (!$(cardSelector).length) return;

            const closeDropdowns = () => {
                $(".flight-location-dropdown").removeClass("show");
            };
            const closeTravelerDropdown = () => {
                $(cardSelector).find(".flight-traveler-dropdown").removeClass("show");
            };

            const updateTravelerSummary = () => {
                const adult = Number($(cardSelector).find("[data-traveler-count='adult']").text()) || 0;
                const children = Number($(cardSelector).find("[data-traveler-count='children']").text()) || 0;
                const infant = Number($(cardSelector).find("[data-traveler-count='infant']").text()) || 0;
                const total = adult + children + infant;
                const travelerLabel = total > 1 ? "Travelers" : "Traveler";
                const cabinClass =
                    $(cardSelector).find(".flight-traveler-class__option input:checked").val() || "Economy";

                $(cardSelector).find(".flight-traveler-total").text(`${total} ${travelerLabel}`);
                $(cardSelector).find(".flight-traveler-class-value").text(cabinClass);
            };

            const syncActiveAirportOption = (target) => {
                const $field = $(cardSelector).find(`.flight-field-trigger[data-dropdown-target='${target}']`);
                const city = ($field.find(".flight-city").text() || "").trim().toLowerCase();
                const routeText = ($field.find(".flight-route").text() || "").trim().toLowerCase();

                const $dropdown = $(cardSelector).find(`.flight-location-dropdown[data-dropdown='${target}']`);
                $dropdown.find(".flight-airport-option").each(function () {
                    const optionCity = String($(this).data("city") || "").trim().toLowerCase();
                    const optionCode = String($(this).data("code") || "").trim().toLowerCase();
                    const isActive = optionCity === city || routeText.startsWith(`${optionCode} |`);
                    $(this).toggleClass("active", isActive);
                });
            };

            syncActiveAirportOption("from");
            syncActiveAirportOption("to");

            $(document).on("click", function (event) {
                if (!$(event.target).closest(".flight-location-field").length) {
                    closeDropdowns();
                }
                if (!$(event.target).closest(".flight-traveler-field").length) {
                    closeTravelerDropdown();
                }
            });

            $(cardSelector).on("click", ".flight-field-trigger", function (event) {
                event.preventDefault();
                event.stopPropagation();

                const target = $(this).data("dropdownTarget");
                const $dropdown = $(this)
                    .closest(".flight-location-field")
                    .find(`.flight-location-dropdown[data-dropdown='${target}']`);

                const isVisible = $dropdown.hasClass("show");
                closeDropdowns();

                if (!isVisible) {
                    $dropdown.addClass("show");
                    $dropdown.find(".flight-airport-search").trigger("focus").trigger("input");
                }
            });

            $(cardSelector).on("input", ".flight-airport-search", function () {
                const query = $(this).val().toLowerCase().trim();
                const $dropdown = $(this).closest(".flight-location-dropdown");
                let visibleItems = 0;

                $dropdown.find(".flight-airport-option").each(function () {
                    const searchText = [
                        $(this).data("city"),
                        $(this).data("code"),
                        $(this).data("airport")
                    ]
                        .join(" ")
                        .toLowerCase();

                    const matched = !query || searchText.includes(query);
                    $(this).toggleClass("d-none", !matched);
                    if (matched) visibleItems += 1;
                });

                $dropdown.find(".flight-airport-empty").toggleClass("d-none", visibleItems !== 0);
            });

            $(cardSelector).on("click", ".flight-airport-option", function (event) {
                event.preventDefault();
                const $option = $(this);
                const $dropdown = $option.closest(".flight-location-dropdown");
                const target = $dropdown.data("dropdown");
                const city = $option.data("city");
                const code = $option.data("code");
                const airport = $option.data("airport");

                const $targetField = $(cardSelector).find(`.flight-field-trigger[data-dropdown-target='${target}']`);
                $targetField.find(".flight-city").text(city);
                $targetField.find(".flight-route").text(`${code} | ${airport}`);
                syncActiveAirportOption(target);

                closeDropdowns();
            });

            $(cardSelector).on("click", ".flight-swap-btn", function () {
                const $from = $(cardSelector).find(".flight-field-trigger[data-dropdown-target='from']");
                const $to = $(cardSelector).find(".flight-field-trigger[data-dropdown-target='to']");

                const fromCity = $from.find(".flight-city").text();
                const fromRoute = $from.find(".flight-route").text();
                const toCity = $to.find(".flight-city").text();
                const toRoute = $to.find(".flight-route").text();

                $from.find(".flight-city").text(toCity);
                $from.find(".flight-route").text(toRoute);
                $to.find(".flight-city").text(fromCity);
                $to.find(".flight-route").text(fromRoute);
                syncActiveAirportOption("from");
                syncActiveAirportOption("to");
            });

            $(cardSelector).on("click", ".flight-traveler-trigger", function (event) {
                event.preventDefault();
                event.stopPropagation();
                const $dropdown = $(this).closest(".flight-traveler-field").find(".flight-traveler-dropdown");
                const isVisible = $dropdown.hasClass("show");
                closeTravelerDropdown();
                if (!isVisible) {
                    $dropdown.addClass("show");
                }
            });

            $(cardSelector).on("click", ".flight-traveler-stepper__btn", function () {
                const role = $(this).data("travelerRole");
                const action = $(this).data("action");
                const $count = $(cardSelector).find(`[data-traveler-count='${role}']`);
                const current = Number($count.text()) || 0;
                const min = role === "adult" ? 1 : 0;
                const max = 9;

                let next = current;
                if (action === "increase") next = Math.min(max, current + 1);
                if (action === "decrease") next = Math.max(min, current - 1);

                $count.text(next);
                updateTravelerSummary();
            });

            $(cardSelector).on("change", ".flight-traveler-class__option input", function () {
                updateTravelerSummary();
            });

            $(cardSelector).on("click", ".flight-traveler-class__option", function () {
                $(this).find("input").prop("checked", true).trigger("change");
            });

            $(cardSelector).on("click", ".flight-traveler-done", function () {
                updateTravelerSummary();
                closeTravelerDropdown();
            });

            updateTravelerSummary();

            const formatDateFromMoment = (dateMoment) => ({
                value: dateMoment.format("DD MMM 'YY"),
                weekDay: dateMoment.format("dddd"),
            });

            const renderDateRange = ($dateField, startMoment, endMoment) => {
                const start = formatDateFromMoment(startMoment);
                const end = formatDateFromMoment(endMoment);

                const $startTarget = $dateField.find(".flight-date-content[data-date-role='depart']");
                const $endTarget = $dateField.find(".flight-date-content[data-date-role='return']");

                $startTarget.find(".flight-date-value").text(start.value);
                $startTarget.find(".flight-date-day").text(start.weekDay);
                $endTarget.find(".flight-date-value").text(end.value);
                $endTarget.find(".flight-date-day").text(end.weekDay);
            };

            const hasDateRangePicker =
                typeof window.moment === "function" &&
                typeof $.fn.daterangepicker === "function";

            $(cardSelector).find(".flight-date-field").each(function () {
                const $dateField = $(this);
                const $input = $dateField.find(".flight-daterange-input");
                if (!$input.length || !hasDateRangePicker) return;

                const raw = ($input.val() || "").split("|");
                const startDate = raw[0] ? window.moment(raw[0], "YYYY-MM-DD") : window.moment();
                const endDate = raw[1] ? window.moment(raw[1], "YYYY-MM-DD") : startDate.clone();

                $input.daterangepicker({
                    autoUpdateInput: false,
                    autoApply: true,
                    startDate,
                    endDate,
                    opens: "center",
                    showCustomRangeLabel: false,
                    locale: {
                        format: "YYYY-MM-DD",
                    },
                });

                renderDateRange($dateField, startDate, endDate);

                const updateDateViews = (picker) => {
                    if (!picker) return;
                    const startValue = picker.startDate.format("YYYY-MM-DD");
                    const endValue = picker.endDate.format("YYYY-MM-DD");
                    $input.val(`${startValue}|${endValue}`);
                    renderDateRange($dateField, picker.startDate, picker.endDate);
                };

                $input.on("showCalendar.daterangepicker calendar.daterangepicker", function (event, picker) {
                    updateDateViews(picker);
                });

                $input.on("apply.daterangepicker", function (event, picker) {
                    updateDateViews(picker);
                });
            });

            $(cardSelector).on("click", ".flight-date-trigger", function (event) {
                event.preventDefault();
                const $dateField = $(this).closest(".flight-date-field");
                const $input = $dateField.find(".flight-daterange-input");
                if ($input.length) {
                    $input.trigger("click");
                }
            });
        },
    }

    $(document).ready(function () {
        // Active all function
        config.init()
        // Preloader always in bottom
        $(window).on('load', () => $('.preloader').fadeOut());
    })
})(jQuery);
