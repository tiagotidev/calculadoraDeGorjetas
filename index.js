const calculatePercentage = (value, percentage) =>{
    const percentageValue = (value/ 100) * percentage;
    return percentageValue;
};

const calculateTip = (event) => {
    const tagTotalValue = document.getElementById("totalvalue");
    const tagTipvalue = document.getElementById("tipvalue");
    const tagOriginalValue = document.getElementById("originalvalue");
    event.preventDefault();
    console.log("teste");
    const formData = new FormData(event.target);
  
    const value = formData.get("value");
   
    const percentage = formData.get("percentage");
    const percentageValue = calculatePercentage(value, percentage);

    tagOriginalValue.textContent = value + "RS";
    tagTipvalue.textContent = percentageValue + "RS";
    tagTotalValue.textContent = `${Number(value) + percentageValue}`;

    console.log(value, percentage);

};  
 
/*
 <h1 id="totalvaleu" class="align-center mt-2">200$</h1>
            <div class="flex gap-2 mt-4">
                <div>
                    <p>Valor da gorjeta</p>
                    <p id="tipvalue" class="mt-1">100 R$</p>
                </div>
                <div>
                    <p>Valor original</p>
                    <p id="orignalvalue" class="mt-1">100 R$</p>
                </div> */