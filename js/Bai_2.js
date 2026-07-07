        function checkPerfect(num) {
            let sum = 0;
            for (let i = 1; i < num; ++i) {
                if (num % i == 0) {
                    sum += i;
                }
            }
            if (num == sum) {
                return true;
            } else {
                return false;
            }
        }

        document.getElementById("checkPerfect").onclick = function () {
            let num = Number(document.getElementById("num").value);
            let result = checkPerfect(num);
            document.getElementById("result").innerHTML =
                `<p>is ${num} a perfect Number: ${result}</p>`;
        }
