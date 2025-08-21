'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { generateImage } from '@/utils/gemini';

type FormData = {
  prompt: string;
};

export default function ImageGeneratorComponent() {
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState<string>('');
  const [apiKeySet, setApiKeySet] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const {
    register,
    handleSubmit,
    reset,
    formState: {},
  } = useForm<FormData>();

  useEffect(() => {
    // Try to get API key from environment variable
    const envApiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
    if (envApiKey && envApiKey !== 'your_api_key_here') {
      setApiKey(envApiKey);
      setApiKeySet(true);
    }
  }, []);

  const handleApiKeySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (apiKey.trim()) {
      setApiKeySet(true);
    }
  };

  const onSubmit = async (data: FormData) => {
    const userPrompt = data.prompt.trim();
    if (!userPrompt) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Call Gemini API for image generation/description
      const response = await generateImage(apiKey, userPrompt);
      
      if (response.success) {
        if (response.data === "IMAGE_GENERATION_NOT_AVAILABLE" && response.description) {
          // Show the description and a note about image generation not being available
          setError(response.message || 'Direct image generation is not available with the current API version');
          setImage(null);
          
          // Display the description instead
          const description = response.description || '';
          const errorDiv = document.createElement('div');
          errorDiv.innerHTML = description;
          setError(`Note: The current Gemini API version doesn't support direct image generation through this SDK.`);
          
          // Show the description in a special area
          document.getElementById('image-description')?.classList.remove('hidden');
          document.getElementById('description-text')!.textContent = description;
        } else if (response.data && response.data !== "IMAGE_GENERATION_NOT_AVAILABLE") {
          // Set the base64 image data if it's available
          setImage(response.data);
        } else {
          setError('Failed to generate image description');
        }
      } else {
        setError(response.error || 'Failed to generate image description');
      }
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  if (!apiKeySet) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] p-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 w-full max-w-md">
          <h2 className="text-2xl font-bold mb-4 text-center">Enter your Gemini API Key</h2>
          <p className="mb-4 text-gray-600 dark:text-gray-300 text-sm">
            Get your API key from{' '}
            <a
              href="https://aistudio.google.com/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:underline"
            >
              Google AI Studio
            </a>
          </p>
          <form onSubmit={handleApiKeySubmit} className="space-y-4">
            <div>
              <input
                type="text"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Paste your API key here"
                className="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors"
            >
              Start Generating
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-8">
      <div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label htmlFor="prompt" className="block text-sm font-medium mb-1">
              Describe the image you want to generate
            </label>
            <textarea
              id="prompt"
              {...register('prompt', { required: true })}
              className="w-full p-3 border rounded-md h-32 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
              placeholder="E.g., A futuristic cityscape with flying cars at sunset"
              disabled={isLoading}
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors disabled:opacity-50"
            disabled={isLoading}
          >
            {isLoading ? 'Generating...' : 'Generate Description'}
          </button>
        </form>
      </div>

      {isLoading && (
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      )}

      {error && (
        <div className="bg-yellow-100 border border-yellow-400 text-yellow-800 px-4 py-3 rounded relative">
          <strong className="font-bold">Note: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}
      
      <div id="image-description" className="hidden border rounded-lg overflow-hidden">
        <h3 className="bg-gray-100 dark:bg-gray-800 px-4 py-2 font-medium">Generated Image Description</h3>
        <div className="p-4">
          <p id="description-text" className="whitespace-pre-wrap"></p>
        </div>
      </div>

      {image && !isLoading && (
        <div className="border rounded-lg overflow-hidden">
          <h3 className="bg-gray-100 dark:bg-gray-800 px-4 py-2 font-medium">Generated Image</h3>
          <div className="p-4 flex justify-center">
            <img 
              src={`data:image/png;base64,${image}`} 
              alt="Generated by AI" 
              className="max-w-full rounded shadow-lg"
              style={{ maxHeight: '512px' }}
            />
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 px-4 py-3 flex justify-end">
            <button
              onClick={() => {
                // Create a download link for the image
                const link = document.createElement('a');
                link.href = `data:image/png;base64,${image}`;
                link.download = `gemini-generated-${Date.now()}.png`;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
            >
              Download Image
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
