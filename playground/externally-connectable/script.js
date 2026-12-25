{
    const form   = document.querySelector("#test-form")
    const extId  = document.querySelector("#extension-id")
    const result = document.querySelector("#result")

    extId.value = localStorage.getItem("extension-id") || ""
    extId.addEventListener("input", () => localStorage.setItem("extension-id", extId.value))

    form.addEventListener("submit", (event) => 
    {
        event.preventDefault()
        
        const extensionId = extId.value.trim()
        const message     = document.querySelector("#message").value

        try 
        {
            chrome.runtime.sendMessage(extensionId, message, (response) => 
            {
                if (chrome.runtime.lastError) 
                {
                    result.textContent = chrome.runtime.lastError.message
                
                    return
                }
                
                result.textContent = JSON.stringify(response, null, 2);
            })
        } 
        
        catch (error) 
        {
            result.textContent = error.message;
        }
    })
}
