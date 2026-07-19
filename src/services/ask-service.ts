export const askService =
    async (questions: string[], onChunck: (chunk: string) => void): Promise<any> => {
        console.log(questions);
        const response = await
            fetch("http://localhost:8000/ai/Ask-Questions",
                {
                    method: "post",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({"questions": questions}),
                }
            )
        if (!response.body) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        while (true) {
            const {done, value} = await reader.read();
            if (done) break;
            const chunk = decoder.decode(value, {stream: true});
            onChunck(chunk);
        }
    };
