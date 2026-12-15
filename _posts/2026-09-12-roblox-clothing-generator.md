---
layout: post
title: "bloxstyle"
description: "A year of Roblox clothing tools: a custom Stable Diffusion LoRA, Qwen + ComfyUI on Modal, and FLUX.2 UV editing."
---

a year of work across three model generations: training my own Stable Diffusion LoRA, running a serverless GPU web app, then editing small regions of a fixed `585 × 559` Roblox shirt template.

[source](https://github.com/loganhutcheson/bloxstyle)

<div class="image-row equal-images">
  <a href="{{ '/assets/images/roblox-clothing/version-1.png' | relative_url }}" aria-label="Full image: Version 1 custom LoRA generated shirt texture"><img src="{{ '/assets/images/roblox-clothing/version-1.webp' | relative_url }}" width="585" height="559" alt="Version 1 custom LoRA generated shirt texture"></a>
  <a href="{{ '/assets/images/roblox-clothing/version-3.png' | relative_url }}" aria-label="Full image: Version 3 watch editor and live 3D Roblox avatar preview"><img src="{{ '/assets/images/roblox-clothing/version-3.webp' | relative_url }}" width="800" height="449" alt="Version 3 watch editor and live 3D Roblox avatar preview"></a>
</div>

## version 1 — dataset, custom LoRA & Modal A10G

- **dataset:** scraped ~500 Roblox shirt templates (`416` cleaned in `shirt_set.tar`) and grew them to ~8,000 examples using [data augmentation](https://en.wikipedia.org/wiki/Data_augmentation)—shading passes, rotations, and padding to keep every `585 × 559` UV border intact.
- **LoRA training:** hand-rolled rank-16 SD 1.5 cross-attention LoRA layers in PyTorch/Diffusers alongside a Lineart ControlNet LoRA, testing across 300+ saved checkpoints.
- **first cloud deploy:** served it on **Modal A10G** GPUs behind Next.js on Vercel. full-template generation kept the UV seams, but changing one detail meant regenerating the whole shirt.

<div class="image-row equal-images">
  <a href="{{ '/assets/images/roblox-clothing/teaching-shading.png' | relative_url }}" aria-label="Full image: Shaded blue hoodie texture trained via data augmentation"><img src="{{ '/assets/images/roblox-clothing/teaching-shading.webp' | relative_url }}" width="585" height="559" alt="Shaded blue hoodie texture trained via data augmentation"></a>
  <a href="{{ '/assets/images/roblox-clothing/shirt-gen-001.png' | relative_url }}" aria-label="Full image: Generated crimson and silver mosaic Roblox shirt texture"><img src="{{ '/assets/images/roblox-clothing/shirt-gen-001.webp' | relative_url }}" width="585" height="559" alt="Generated crimson and silver mosaic Roblox shirt texture"></a>
</div>
<p class="muted" style="font-size:13px;margin-top:-16px">left: the first run where the LoRA picked up fabric shading from the augmented shading passes; right: a full-template generation.</p>

## version 2 — Qwen + ComfyUI on Modal

- **workflow:** moved to Qwen Image Edit 2509 BF16 wired through a 24-node ComfyUI graph (3 reference images, 8-step Lightning LoRA, and ControlNet Union with DWPose + Depth Anything).
- **Modal & warm-boot UX:** packaged the weights and ComfyUI graph onto serverless [Modal](https://modal.com/) GPUs. cold starts timed out requests, so the page sends a [warm-up ping](https://github.com/loganhutcheson/bloxstyle/commit/0d9cbd3) on load to start the GPU before anyone clicks generate.
- **product stack:** added Google sign-in, Prisma credit tracking with automatic refunds on upstream errors, and Stripe checkout.

<p><a href="{{ '/assets/images/roblox-clothing/qwen-comfyui.png' | relative_url }}" aria-label="Full image: 24-node Qwen Image Edit ComfyUI workflow graph"><img src="{{ '/assets/images/roblox-clothing/qwen-comfyui.webp' | relative_url }}" width="1600" height="1274" style="width:100%;height:auto;border-radius:6px;display:block;margin:24px 0" alt="24-node Qwen Image Edit ComfyUI workflow graph"></a></p>

## version 3 — FLUX.2 Klein 4B, watch editor & outcomes

- **targeted editing:** switched to 4-step **FLUX.2 Klein 4B** running locally on Apple Silicon MPS and on scale-to-zero **Modal L40S** containers with a persistent Hugging Face volume cache.
- **watch editor & 3D preview:** built a TypeScript canvas tool that wraps watch geometry across the arm UV faces, sends only a `512 × 512` masked crop to FLUX so surrounding pixels stay untouched, and renders live 3D Three.js avatar previews.
- **outcomes:** completed [Lanturn](https://lanturn.ai/)’s Founding Sprint, accepted a **$100 founder’s grant**, and hit **60 organic Google Search clicks in 28 days** on `robloxclothing.com`.

<p><a href="{{ '/assets/images/roblox-clothing/search-impact.png' | relative_url }}" aria-label="Full image: Google Search Impact badge showing 60 clicks in 28 days"><img src="{{ '/assets/images/roblox-clothing/search-impact.webp' | relative_url }}" width="926" height="1174" style="max-width:380px;width:100%;height:auto;border-radius:8px;display:block;margin:24px 0" alt="Google Search Impact: 60 clicks in 28 days for robloxclothing.com"></a></p>
