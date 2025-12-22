import { createClient } from '@/utils/supabase/server';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import nodemailer from 'nodemailer';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function GET(request: Request) {
  try {
    const cookieStore = cookies();
    const supabase = await createClient(cookieStore);

    // Get current user
    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get user's profile
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (!profile) {
      return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
    }

    if (!profile.shop_id) {
      return NextResponse.json({ error: 'Shop not found' }, { status: 404 });
    }

    // Get shop's products
    const { data: products, error: productsError } = await supabase
      .from('products')
      .select('*')
      .eq('shop_id', profile.shop_id);

    if (productsError) {
      return NextResponse.json({ error: productsError.message }, { status: 500 });
    }

    // Check for low stock items (4 or fewer)
    const lowStockItems = products.filter(product => product.stock <= 4);

    // Get recent sales data for AI analysis
    const { data: recentSales } = await supabase
      .from('sales')
      .select(`
        *,
        sale_items:sale_items(*, products(*))
      `)
      .eq('shop_id', profile.shop_id)
      .gte('created_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()) // Last 30 days
      .limit(50);

    // Generate AI insights
    let aiAdvice = null;
    if (lowStockItems.length > 0 || products.length > 0) {
      try {
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        const prompt = `
You are an inventory management AI assistant. Analyze this inventory data and provide actionable advice:

Current Inventory (${products.length} products):
${products.map(p => `- ${p.name}: ${p.stock} units (SKU: ${p.sku || 'N/A'})`).join('\n')}

Low Stock Alerts (≤4 units):
${lowStockItems.length > 0 ?
  lowStockItems.map(p => `- ${p.name}: ${p.stock} units remaining`).join('\n') :
  'No items currently low on stock'}

Recent Sales (Last 30 days):
${recentSales?.length || 0} transactions

Please provide:
1. Immediate action items for low stock
2. Inventory optimization suggestions
3. Sales trend analysis
4. Reorder recommendations

Keep response concise but actionable.
`;

        const result = await model.generateContent(prompt);
        aiAdvice = result.response.text();
      } catch (aiError) {
        console.error('Gemini AI error:', aiError);
        aiAdvice = 'AI analysis temporarily unavailable. Please check your Gemini API key configuration.';
      }
    }

    // Send email alerts for low stock
    if (lowStockItems.length > 0) {
      await sendLowStockAlert(profile, lowStockItems);
    }

    return NextResponse.json({
      success: true,
      data: {
        totalProducts: products.length,
        lowStockItems: lowStockItems.length,
        lowStockProducts: lowStockItems,
        aiAdvice,
        lastChecked: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('Inventory monitor error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

async function sendLowStockAlert(profile: any, lowStockItems: any[]) {
  try {
    // Get user's email from auth
    const cookieStore = cookies();
    const supabase = await createClient(cookieStore);
    const { data: { user } } = await supabase.auth.getUser();

    if (!user?.email) return;

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: process.env.SMTP_FROM || 'noreply@stockflow.com',
      to: user.email,
      subject: '🚨 Low Stock Alert - Action Required',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #dc3545;">Low Stock Alert</h2>
          <p>Hello ${profile.full_name},</p>
          <p>The following items in your inventory are running low (4 units or fewer):</p>

          <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
            ${lowStockItems.map(item => `
              <div style="margin-bottom: 10px; padding: 10px; border-left: 4px solid #dc3545; background: white;">
                <strong>${item.name}</strong><br>
                <span style="color: #dc3545;">Only ${item.stock} units remaining</span><br>
                <small style="color: #666;">SKU: ${item.sku || 'N/A'}</small>
              </div>
            `).join('')}
          </div>

          <p><strong>Recommended Actions:</strong></p>
          <ul>
            <li>Reorder these items immediately</li>
            <li>Check your dashboard for AI-powered insights</li>
            <li>Review sales trends to optimize inventory</li>
          </ul>

          <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/dashboard"
             style="background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0;">
            View Dashboard
          </a>

          <hr>
          <p style="color: #666; font-size: 12px;">StockFlow - Inventory Management System</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
  } catch (error) {
    console.error('Failed to send low stock alert:', error);
  }
}