function replaceTemplate(template, item) {
          
          let output = template.replace(/{%PRODUCTNAME%}/g, item.name);
          output = output.replace(/{%BRAND%}/g, item.brand);
          output = output.replace(/{%PRICE%}/g, item.price.toFixed(2));
          output = output.replace(/{%QUANTITY%}/g, item.quantity);
          output = output.replace(/{%ID%}/g, item.id);
          
          const emojiMap = {
            "bathroom": "🛁🧼",
            "kitchen": "🔪🥣",
            "general": "📦🏠",
            "online": "🛒🌐"
          };
          const emoji = emojiMap[item.category] || emojiMap[item.source] || '📦';
          output = output.replace(/{%EMOJI%}/g, emoji);
          
          return output;
        }