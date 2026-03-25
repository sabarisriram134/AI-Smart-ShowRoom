FROM python:3.11-slim

WORKDIR /app

# Copy requirements
COPY Requirements.txt .

# Install dependencies
RUN pip install --no-cache-dir -r Requirements.txt

# Copy application
COPY . .

# Expose port
EXPOSE 8000

# Run training on startup (optional)
# RUN python training/train_all.py

# Start FastAPI
CMD ["uvicorn", "API:app", "--host", "0.0.0.0", "--port", "8000"]
