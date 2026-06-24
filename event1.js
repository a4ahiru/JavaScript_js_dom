function showMessage(){
                alert("クリックされました！");
            };

            function showMessage2(){
                alert("マウスオーバーされました！");
            };

            let targetButton = document.querySelector("button");
            targetButton.addEventListener("click",showMessage);

            let targetElement = document.querySelector("#target");
            targetElement.addEventListener("mouseover",showMessage2);