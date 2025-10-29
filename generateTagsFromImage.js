import ollama from "ollama";

export async function generateTagsFromImage(imageBuffer) {
    try {
        const base64 = imageBuffer.toString("base64");
        const prompt = `
            Describe the image in concise, comma-separated tags.
            Include:
            - objects (things you can see)
            - attributes (colors, textures)
            - actions (verbs)
            - scene (environment)
            - style or mood
            Return JSON format like:
            {
            "objects": [],
            "attributes": [],
            "actions": [],
            "scene": "",
            "style": []
            }
        `;

        const response = await ollama.chat({
            model: "llava",
            messages: [
                {
                    role: "user",
                    content: prompt,
                    images: [base64], // ✅ This is the correct way to attach an image
                },
            ],

        });

        let output = response.message?.content?.trim();
        // Ensure it's valid JSON
        if (output.startsWith("```")) {
            output = output.replace(/```(json)?/g, "").trim();
        }

        return JSON.parse(output);
    } catch (error) {
        console.error("❌ Error from generateTagsFromImage:", error.message);
        throw error;
        //         ResponseError: json: cannot unmarshal array into Go struct field ChatRequest.messages.content of type string
        //     at checkOk(file:///C:/Users/isaac.benitez/Documents/image-tag-generator/node_modules/ollama/dist/browser.mjs:73:9)
        //             at process.processTicksAndRejections(node: internal / process / task_queues: 105: 5)
        //     at async post(file:///C:/Users/isaac.benitez/Documents/image-tag-generator/node_modules/ollama/dist/browser.mjs:156:3)
        //                 at async Ollama.processStreamableRequest(file:///C:/Users/isaac.benitez/Documents/image-tag-generator/node_modules/ollama/dist/browser.mjs:296:22)
        //                     at async generateTagsFromImage(file:///C:/Users/isaac.benitez/Documents/image-tag-generator/generateTagsFromImage.js:23:22)
        //                         at async file:///C:/Users/isaac.benitez/Documents/image-tag-generator/server.js:18:22 {
        //                         error: 'json: cannot unmarshal array into Go struct field ChatRequest.messages.content of type string',
        //                         status_code: 400
        // }
    }

}
