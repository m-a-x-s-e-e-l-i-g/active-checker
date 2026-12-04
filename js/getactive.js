$(document).ready(function() {
    const form = document.getElementById("getactiveform");
    const result = document.getElementById("result");
    const canvas = document.getElementById("canvas");
    let radar;

    function fitChart(printing = false) {
        const width = result.clientWidth;
        radar.scale.pointLabelFontSize = width < 440 ? 12 : 16;
        radar.scale.lineColor = printing ? radar.options.scaleLineColor : "#d1d9db";
        radar.chart.aspectRatio = width < 440 ? 1.55 : 2;
        radar.resize().render(true);
    }

    new ResizeObserver(function () {
        if (radar && result.clientWidth !== radar.chart.width) fitChart();
    }).observe(result);
    window.addEventListener("beforeprint", function () {
        if (!radar) return;
        // The original printed chart uses a 600 × 300 drawing area.
        result.style.width = "600px";
        fitChart(true);
        // Flatten the canvas to preserve the bitmap used by the original print view.
        const ctx = radar.chart.ctx;
        ctx.putImageData(ctx.getImageData(0, 0, canvas.width, canvas.height), 0, 0);
    });
    window.addEventListener("afterprint", function () {
        if (!radar) return;
        result.style.removeProperty("width");
        fitChart();
    });

    function showResult() {
        $("#getactiveform").hide();
        $("#result").show();
        const data = {
            labels: [ "Appreciative", "Co-creative", "Transformative", "Imaginative", "Values-based", "Experience focused" ],
            datasets: [ {
                label: "ACTIVE",
                fillColor: "rgba(0,0,0,0.2)",
                strokeColor: "rgba(0,0,0,1)",
                pointColor: "rgba(0,0,0,1)",
                pointStrokeColor: "#000",
                pointHighlightFill: "#000",
                pointHighlightStroke: "rgba(0,0,0,1)",
                data: [ Math.round(parseFloat($("input:radio[name=appreciative1]:checked").val()) + parseFloat($("input:radio[name=appreciative2]:checked").val()) + parseFloat($("input:radio[name=appreciative3]:checked").val())), Math.round(parseFloat($("input:radio[name=cocreative1]:checked").val()) + parseFloat($("input:radio[name=cocreative2]:checked").val()) + parseFloat($("input:radio[name=cocreative3]:checked").val())), Math.round(parseFloat($("input:radio[name=transformative1]:checked").val()) + parseFloat($("input:radio[name=transformative2]:checked").val()) + parseFloat($("input:radio[name=transformative3]:checked").val())), Math.round(parseFloat($("input:radio[name=imaginative1]:checked").val()) + parseFloat($("input:radio[name=imaginative2]:checked").val()) + parseFloat($("input:radio[name=imaginative3]:checked").val())), Math.round(parseFloat($("input:radio[name=valuebased1]:checked").val()) + parseFloat($("input:radio[name=valuebased2]:checked").val()) + parseFloat($("input:radio[name=valuebased3]:checked").val())), Math.round(parseFloat($("input:radio[name=experiencefocused1]:checked").val()) + parseFloat($("input:radio[name=experiencefocused2]:checked").val()) + parseFloat($("input:radio[name=experiencefocused3]:checked").val())) ]
            } ]
        };

        canvas.setAttribute("aria-label", data.labels.map((label, i) =>
            label + ": " + data.datasets[0].data[i]
        ).join(", "));

        radar = new Chart(canvas.getContext("2d")).Radar(data, {
            pointLabelFontSize: 16,
            pointLabelFontColor: "#0a81ea",
            animation: false,
            scaleOverride: true,
            scaleStartValue: 0,
            scaleSteps: 10,
            scaleStepWidth: 10,
            showTooltips: false
        });

        fitChart();
        $("#result h1").trigger("focus");
        window.scrollTo(0, 0);
    }

    function focusPanel() {
        $(".panels h4:visible").trigger("focus");
        window.scrollTo(0, 0);
    }

    $("#continue").on("click", function () {
        document.body.classList.add("started");
        $("#intro").hide();
        $(".form").show();
        focusPanel();
    });
    $("[data-stage]").on("click", function () {
        document.getElementById(this.dataset.stage).checked = true;
        focusPanel();
    });
    $("#finish").on("click", showResult);
    $("#restart").on("click", function () {
        radar.destroy();
        radar = null;
        canvas.removeAttribute("aria-label");
        form.reset();
        $("#result, .form").hide();
        $(form).show();
        document.body.classList.remove("started");
        $("#intro").show();
        $("#continue").trigger("focus");
        window.scrollTo(0, 0);
    });
    $("#print").on("click", function () { window.print(); });
});
