export class CounterUp {
  constructor(element, options = {}) {
    this.counterUp = element;
    this.maxCount = 99999;
    this.maxNum = 9;
    this.currentNum = this.counterUp.dataset.count || '0';
    this.currentNumArray = this.currentNum.split('');
    this.duration = options.duration || 1000;
    this.easing = options.easing || 'ease-in-out';

    this.#init();
  }

  #init() {
    this.counterUp.innerHTML = '';

    console.log('this.currentNum', this.currentNum);
    
  
    if (parseInt(this.currentNum) > this.maxCount) {
      this.currentNum = `${this.maxCount}`;
      this.currentNumArray = this.currentNum.split('');
    }
  
    this.currentNumArray.forEach(num => {
      const ul = this.#createDigitUl(num);
      ul.style.transform = 'translate3d(0, 0, 0)';
      this.counterUp.appendChild(ul);
    });
  
    if (parseInt(this.currentNum) >= this.maxCount) {
      const plusDiv = document.createElement('div');
      plusDiv.textContent = '+';
      this.counterUp.appendChild(plusDiv);
    }
  
    // this.run();
  }

  #createDigitUl(num) {
    const ul = document.createElement('ul');
    ul.dataset.num = num;
    const numbers = this.#getNumList(0);
    numbers.forEach(n => {
      ul.innerHTML += `<li>${n}</li>`;
    });
    return ul;
  }

  #getNumList(startNum) {
    const arr = [];
    let num = startNum;
    let count = 0;
    while (count <= this.maxNum) {
      arr.push(num.toString());
      num = (num + 1) % (this.maxNum + 1);
      count++;
    }
    return arr;
  }

  run() {
    const uls = this.counterUp.querySelectorAll('ul');
    uls.forEach((ul, i) => {
      const num = parseInt(ul.dataset.num);
      ul.style.transform = `translate3d(0, ${num * -10}%, 0)`;
      ul.style.transition = `transform ${this.duration}ms ${this.easing}`;
    });
  }

  update(newNum) {
    if (!newNum || isNaN(newNum)) {
      console.warn('counterUp.update: invalid newNum');
      return;
    }
  
    let targetNum = parseInt(newNum);
  
    let overMax = false;
    if (targetNum >= this.maxCount) {
      targetNum = this.maxCount;
      overMax = true;
    }
  
    const newStr = targetNum.toString();
    const newArray = newStr.split('');
  
    const oldLength = this.currentNumArray.length;
    const newLength = newArray.length;
  
    // 比較長度：後面補或移除
    if (newLength > oldLength) {
      const diff = newLength - oldLength;
      for (let i = 0; i < diff; i++) {
        const ul = this.#createDigitUl('0');
        ul.style.transform = 'translate3d(0, 50%, 0)';
        this.counterUp.appendChild(ul);
      }
    } else if (newLength < oldLength) {
      const diff = oldLength - newLength;
      for (let i = 0; i < diff; i++) {
        const uls = this.counterUp.querySelectorAll('ul');
        this.counterUp.removeChild(uls[uls.length - 1]);
      }
    }
  
    // 更新每個位數
    const uls = this.counterUp.querySelectorAll('ul');
    uls.forEach((ul, i) => {
      const newDigit = newArray[i];
      const oldDigit = ul.dataset.num;
      if (newDigit !== oldDigit) {
        ul.dataset.num = newDigit;
        ul.style.transform = `translate3d(0, ${newDigit * -10}%, 0)`;
        ul.style.transition = `transform ${this.duration}ms ${this.easing}`;
      }
    });
  
    // 加上或移除 '+'
    const plusDiv = this.counterUp.querySelector('div');
    if (overMax) {
      if (!plusDiv) {
        const newPlusDiv = document.createElement('div');
        newPlusDiv.textContent = '+';
        this.counterUp.appendChild(newPlusDiv);
      }
    } else {
      if (plusDiv) {
        this.counterUp.removeChild(plusDiv);
      }
    }
  
    this.currentNum = newStr;
    this.currentNumArray = newArray;
  }
}





