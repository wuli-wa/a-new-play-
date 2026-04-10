document.addEventListener('DOMContentLoaded', () => {
    const codeInput = document.getElementById('codeInput');
    const submitButton = document.getElementById('submitButton');
    const loadingDiv = document.getElementById('loading');
    const errorResultsDiv = document.getElementById('errorResults');
    const errorList = document.getElementById('errorList');
    const suggestionResultsDiv = document.getElementById('suggestionResults');
    const suggestionList = document.getElementById('suggestionList');
    const noIssuesDiv = document.getElementById('noIssues');

    submitButton.addEventListener('click', async () => {
        const code = codeInput.value;

        // 清空之前的结果
        errorList.innerHTML = '';
        suggestionList.innerHTML = '';
        errorResultsDiv.classList.add('hidden');
        suggestionResultsDiv.classList.add('hidden');
        noIssuesDiv.classList.add('hidden');
        loadingDiv.classList.remove('hidden');

        if (code.trim() === '') {
            alert('请输入代码！');
            loadingDiv.classList.add('hidden');
            return;
        }

        // 模拟API请求
        try {
            // 实际项目中，这里会发送一个HTTP请求到后端API
            // const response = await fetch('/api/check-code', {
            //     method: 'POST',
            //     headers: {
            //         'Content-Type': 'application/json'
            //     },
            //     body: JSON.stringify({ code: code })
            // });
            // const data = await response.json();

            // 模拟数据（实际项目中会从后端获取）
            const data = await new Promise(resolve => {
                setTimeout(() => {
                    const mockErrors = [
                        { line: 12, message: "变量 'onclick' 拼写错误，应为 'onclickik'" },
                        { line: 20, message: "if语句缺少else分支" }
                    ];
                    const mockSuggestions = [
                        { message: "优先使用let或const代替var声明变量" },
                        { message: "可以为函数添加JSDoc注释提高可读性" }
                    ];

                    // 如果代码包含特定关键词，模拟没有问题
                    if (code.toLowerCase().includes("no errors")) {
                         resolve({ errors: [], suggestions: [] });
                    } else if (code.toLowerCase().includes("only errors")) {
                        resolve({ errors: mockErrors, suggestions: [] });
                    } else if (code.toLowerCase().includes("only suggestions")) {
                        resolve({ errors: [], suggestions: mockSuggestions });
                    }
                    else {
                        resolve({ errors: mockErrors, suggestions: mockSuggestions });
                    }
                }, 1500); // 模拟1.5秒的网络延迟
            });


            loadingDiv.classList.add('hidden');

            if (data.errors.length === 0 && data.suggestions.length === 0) {
                noIssuesDiv.classList.remove('hidden');
            } else {
                if (data.errors.length > 0) {
                    data.errors.forEach(error => {
                        const li = document.createElement('li');
                        li.innerHTML = `<strong>第${error.line}行:</strong> ${error.message}`;
                        errorList.appendChild(li);
                    });
                    errorResultsDiv.classList.remove('hidden');
                }

                if (data.suggestions.length > 0) {
                    data.suggestions.forEach(suggestion => {
                        const li = document.createElement('li');
                        li.textContent = suggestion.message;
                        suggestionList.appendChild(li);
                    });
                    suggestionResultsDiv.classList.remove('hidden');
                }
            }

        } catch (error) {
            console.error('Error:', error);
            loadingDiv.classList.add('hidden');
            alert('代码检查失败，请稍后再试。');
        }
    });
});
