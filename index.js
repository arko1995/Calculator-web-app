        const display = document.getElementById("display")

        function appendToDisplay(input){

            display.value += input

        }

        function calculate(){
            try {
                display.value = eval(display.value)
            } catch (error) {
                display.value = "Error"
                console.log("calculation error", error)
            }
        }

        function clearDisplay(){
            display.value = " "
        }

        function sliceFromDisplay(){
            display.value = display.value.slice(0,-1)
        }