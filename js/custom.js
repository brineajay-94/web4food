// to get current year
function getYear() {
    var currentDate = new Date();
    var currentYear = currentDate.getFullYear();
    document.querySelector("#displayYear").innerHTML = currentYear;
}

getYear();

var whatsappNumber = "9779763734429";

function whatsappUrl(message) {
    return "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
}

document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".order_online, .slider_section .btn-box a, .offer_section .box .detail-box > a, .food_section .options a, .local-location a").forEach(function (link) {
        var product = link.closest(".food_section .box, .offer_section .box");
        var productName = product && product.querySelector(".detail-box h5");
        var message = productName
            ? "Namaste, I am interested in " + productName.textContent.trim() + ". Please confirm availability and current price."
            : "Namaste, I would like to order local goods.";

        link.href = whatsappUrl(message);
        link.target = "_blank";
        link.rel = "noopener";
    });

    document.querySelectorAll(".whatsapp-order-form").forEach(function (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            var data = new FormData(form);
            var message = [
                "Namaste, I would like to ask about an order.",
                "Name: " + data.get("name"),
                "Phone: " + data.get("phone"),
                "Product: " + data.get("product"),
                data.get("message") ? "Details: " + data.get("message") : ""
            ].filter(Boolean).join("\n");

            window.location.href = whatsappUrl(message);
        });
    });
});


// isotope js
$(window).on('load', function () {
    $('.filters_menu li').click(function () {
        $('.filters_menu li').removeClass('active');
        $(this).addClass('active');

        var data = $(this).attr('data-filter');
        $grid.isotope({
            filter: data
        })
    });

    var $grid = $(".grid").isotope({
        itemSelector: ".all",
        percentPosition: false,
        masonry: {
            columnWidth: ".all"
        }
    })
});

// nice select
$(document).ready(function() {
    $('select').niceSelect();
  });

// client section owl carousel
$(".client_owl-carousel").owlCarousel({
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    navText: [],
    autoplay: true,
    autoplayHoverPause: true,
    navText: [
        '<i class="fa fa-angle-left" aria-hidden="true"></i>',
        '<i class="fa fa-angle-right" aria-hidden="true"></i>'
    ],
    responsive: {
        0: {
            items: 1
        },
        768: {
            items: 2
        },
        1000: {
            items: 2
        }
    }
});