using System.Windows;
using System.Windows.Controls;

namespace Allplan.Wpf.Controls;

/// <summary>
/// Primary text button from the Allplan 2028 UI library.
/// Size, icon order, and a forced design state are properties.
/// When <see cref="State"/> is <see cref="ButtonPrimaryState.Enabled"/>, the
/// button still reacts to hover, press, keyboard focus, and <see cref="UIElement.IsEnabled"/>.
/// </summary>
public class ButtonPrimary : Button
{
    static ButtonPrimary()
    {
        DefaultStyleKeyProperty.OverrideMetadata(
            typeof(ButtonPrimary),
            new FrameworkPropertyMetadata(typeof(ButtonPrimary)));
    }

    public static readonly DependencyProperty SizeProperty =
        DependencyProperty.Register(
            nameof(Size),
            typeof(ButtonPrimarySize),
            typeof(ButtonPrimary),
            new FrameworkPropertyMetadata(ButtonPrimarySize.S));

    /// <summary>Figma Size: S, M, or L.</summary>
    public ButtonPrimarySize Size
    {
        get => (ButtonPrimarySize)GetValue(SizeProperty);
        set => SetValue(SizeProperty, value);
    }

    public static readonly DependencyProperty IconOrderProperty =
        DependencyProperty.Register(
            nameof(IconOrder),
            typeof(ButtonPrimaryOrder),
            typeof(ButtonPrimary),
            new FrameworkPropertyMetadata(ButtonPrimaryOrder.IconFirst));

    /// <summary>Figma Order: icon first or text first.</summary>
    public ButtonPrimaryOrder IconOrder
    {
        get => (ButtonPrimaryOrder)GetValue(IconOrderProperty);
        set => SetValue(IconOrderProperty, value);
    }

    public static readonly DependencyProperty ShowIconProperty =
        DependencyProperty.Register(
            nameof(ShowIcon),
            typeof(bool),
            typeof(ButtonPrimary),
            new FrameworkPropertyMetadata(true));

    /// <summary>Shows the leading or trailing check icon.</summary>
    public bool ShowIcon
    {
        get => (bool)GetValue(ShowIconProperty);
        set => SetValue(ShowIconProperty, value);
    }

    public static readonly DependencyProperty StateProperty =
        DependencyProperty.Register(
            nameof(State),
            typeof(ButtonPrimaryState),
            typeof(ButtonPrimary),
            new FrameworkPropertyMetadata(ButtonPrimaryState.Enabled, OnStateChanged));

    /// <summary>
    /// Figma State. Enabled follows the live pointer and keyboard.
    /// Any other value keeps that design variant visible.
    /// </summary>
    public ButtonPrimaryState State
    {
        get => (ButtonPrimaryState)GetValue(StateProperty);
        set => SetValue(StateProperty, value);
    }

    private static void OnStateChanged(DependencyObject sender, DependencyPropertyChangedEventArgs args)
    {
        if (sender is ButtonPrimary button &&
            args.NewValue is ButtonPrimaryState.Disabled)
        {
            button.IsEnabled = false;
        }
    }
}
